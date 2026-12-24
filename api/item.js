// Função da Vercel: consulta o Divine Pride sem expor sua chave
module.exports = async (req, res) => {
  const id = String(req.query.id || "");
  const tipo = req.query.tipo === "skill" ? "Skill" : "Item";
  if (!/^\d+$/.test(id)) return res.status(400).json({ erro: "ID inválido" });
  const r = await fetch(
    `https://www.divine-pride.net/api/database/${tipo}/${id}?apiKey=${process.env.DIVINE_PRIDE_KEY}`,
    { headers: { "x-server": "LATAM", "Accept-Language": "pt" } }
  );
  if (!r.ok) return res.status(r.status).json({ erro: "Falha na consulta" });
  const d = await r.json();
  res.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate=604800");
  res.status(200).json({ nome: d.name, imagem: d.iconUrl, descricao: d.description });
};
