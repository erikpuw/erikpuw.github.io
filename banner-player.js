// Phát MP4 lên canvas bằng WebCodecs, dùng khi trình duyệt chặn thẻ video tự phát.
// Chỉ đọc loại MP4 của banner: một track H.264, không phân mảnh, không âm thanh.
const BannerPlayer = (() => {
  const CONTAINERS = new Set(["moov", "trak", "mdia", "minf", "stbl"]);
  const MAX_QUEUE = 4;

  function readBoxes(view, start, end, boxes = {}) {
    for (let pos = start; pos + 8 <= end; ) {
      let size = view.getUint32(pos);
      const type = String.fromCharCode(...new Uint8Array(view.buffer, pos + 4, 4));
      let head = 8;
      if (size === 1) {
        size = Number(view.getBigUint64(pos + 8));
        head = 16;
      } else if (size === 0) {
        size = end - pos;
      }
      if (size < head) throw new Error("MP4 hỏng");
      if (CONTAINERS.has(type)) readBoxes(view, pos + head, pos + size, boxes);
      else boxes[type] = pos + head;
      pos += size;
    }
    return boxes;
  }

  function parseMp4(buffer) {
    const view = new DataView(buffer);
    const u32 = (pos) => view.getUint32(pos);
    const box = readBoxes(view, 0, buffer.byteLength);
    const timescale = u32(box.mdhd + (view.getUint8(box.mdhd) === 1 ? 20 : 12));

    // stsd: 8 byte đầu, rồi mục avc1 có 86 byte trước các hộp con.
    const entry = box.stsd + 8;
    const { avcC } = readBoxes(view, entry + 86, entry + u32(entry));
    const description = new Uint8Array(buffer, avcC, u32(avcC - 8) - 8);
    const codec = `avc1.${[...description.subarray(1, 4)].map((b) => b.toString(16).padStart(2, "0")).join("")}`;

    // Bảng dạng [số lần lặp, giá trị] trải ra thành từng khung.
    const expand = (pos) => {
      const out = [];
      for (let i = 0; i < u32(pos + 4); i++) {
        const value = view.getInt32(pos + 12 + i * 8);
        for (let n = u32(pos + 8 + i * 8); n > 0; n--) out.push(value);
      }
      return out;
    };
    const durations = expand(box.stts);
    const shifts = box.ctts ? expand(box.ctts) : [];
    const keys = new Set();
    if (box.stss) for (let i = 0; i < u32(box.stss + 4); i++) keys.add(u32(box.stss + 8 + i * 4) - 1);

    const count = u32(box.stsz + 8);
    const fixedSize = u32(box.stsz + 4);
    const chunkBox = box.stco || box.co64;
    const samples = [];
    let time = 0;
    let run = 0;
    for (let chunk = 0; chunk < u32(chunkBox + 4); chunk++) {
      while (run + 1 < u32(box.stsc + 4) && u32(box.stsc + 8 + (run + 1) * 12) <= chunk + 1) run++;
      let offset = box.stco ? u32(chunkBox + 8 + chunk * 4) : Number(view.getBigUint64(chunkBox + 8 + chunk * 8));
      for (let n = u32(box.stsc + 12 + run * 12); n > 0 && samples.length < count; n--) {
        const i = samples.length;
        const size = fixedSize || u32(box.stsz + 12 + i * 4);
        samples.push({
          data: new Uint8Array(buffer, offset, size),
          key: !box.stss || keys.has(i),
          time: ((time + (shifts[i] || 0)) / timescale) * 1e6,
        });
        offset += size;
        time += durations[i];
      }
    }
    return { config: { codec, description }, samples, duration: (time / timescale) * 1e6 };
  }

  async function start(canvas, src, { onFirstFrame, signal }) {
    if (!("VideoDecoder" in window)) throw new Error("Không có WebCodecs");
    const response = await fetch(src, { signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const { config, samples, duration } = parseMp4(await response.arrayBuffer());
    const { supported } = await VideoDecoder.isConfigSupported(config);
    if (!supported) throw new Error("Không giải mã được");
    signal.throwIfAborted();

    const ctx = canvas.getContext("2d", { alpha: false });
    const frames = [];
    let next = 0;
    let loop = 0;
    let origin = null;
    let raf = 0;

    const decoder = new VideoDecoder({
      output: (frame) => (signal.aborted ? frame.close() : frames.push(frame)),
      error: stop,
    });

    function stop() {
      cancelAnimationFrame(raf);
      frames.splice(0).forEach((frame) => frame.close());
      if (decoder.state !== "closed") decoder.close();
    }
    signal.addEventListener("abort", stop, { once: true });

    // Hết video thì nạp tiếp từ khung đầu với mốc thời gian nối tiếp, nên vòng lặp không khựng.
    function feed() {
      while (frames.length < MAX_QUEUE && decoder.decodeQueueSize < MAX_QUEUE) {
        const sample = samples[next];
        decoder.decode(
          new EncodedVideoChunk({
            type: sample.key ? "key" : "delta",
            timestamp: Math.round(sample.time + loop * duration),
            data: sample.data,
          })
        );
        next = (next + 1) % samples.length;
        if (next === 0) loop++;
      }
    }

    function tick(now) {
      if (decoder.state === "closed") return;
      raf = requestAnimationFrame(tick);
      if (frames.length) {
        const clock = now * 1000;
        // Khung đầu, hoặc vừa quay lại tab: đặt lại mốc thay vì tua đuổi.
        if (origin === null || clock - origin - frames[0].timestamp > 250000) {
          if (origin === null) {
            canvas.width = frames[0].displayWidth;
            canvas.height = frames[0].displayHeight;
            onFirstFrame();
          }
          origin = clock - frames[0].timestamp;
        }
        let due = null;
        while (frames.length && frames[0].timestamp <= clock - origin) {
          due?.close();
          due = frames.shift();
        }
        if (due) {
          ctx.drawImage(due, 0, 0, canvas.width, canvas.height);
          due.close();
        }
      }
      feed();
    }

    decoder.configure(config);
    feed();
    raf = requestAnimationFrame(tick);
  }

  return { start };
})();
