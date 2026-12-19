import sharp from "sharp";
const MAX_WIDTH = 1280; // 4:3 -> 1280x960
const RATIO = 4 / 3;
const AVATAR_SIZE = 300; 
// Função para redimensionar imagens das propriedades na API
export async function resizeSharpImage(file: File): Promise<File> {
    const input = Buffer.from(await file.arrayBuffer());
    const image = sharp(input, { failOn: "none" }).rotate();
    const meta = await image.metadata();
  
    const origW = meta.width;
    const origH = meta.height;
    if (!origW || !origH) throw new Error("Imagem inválida");
  
    let cropW = origW;
    let cropH = origH;
    if (origW / origH > RATIO) {
      cropW = Math.min(origW, Math.floor(origH * RATIO));
    } else {
      cropH = Math.min(origH, Math.floor(origW / RATIO));
    }
  
    const left = Math.floor((origW - cropW) / 2);
    const top = Math.floor((origH - cropH) / 2);
    const width = Math.round(cropW * Math.min(1, MAX_WIDTH / cropW));
    const height = Math.round((width * 3) / 4);
  
    const out = await image
      .extract({ left, top, width: cropW, height: cropH })
      .resize(width, height, { fit: "fill" })
      .jpeg({ quality: 85 })
      .toBuffer();
  
    const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
    return new File([new Uint8Array(out)], name, { type: "image/jpeg" });
  }
// função para reduzir o tamanho das imagens do perfil na API
  export async function resizeSharpAvatar(file: File): Promise<File> {
    const input = Buffer.from(await file.arrayBuffer());
  
    const out = await sharp(input, { failOn: "none" })
      .rotate() // corrige a orientação pelo EXIF (fotos de celular)
      .resize(AVATAR_SIZE, AVATAR_SIZE, {
        fit: "cover",       // preenche o quadrado cortando o excesso
        position: "centre", // corte pelo centro
      })
      .webp({ quality: 85 })
      .toBuffer();
  
    const name = file.name.replace(/\.[^.]+$/, "") + ".webp";
    return new File([new Uint8Array(out)], name, { type: "image/webp" });
  }