import jwt from "jsonwebtoken";

export function sign(user) {
  return jwt.sign({ uid: user.id, rol: user.rol }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
}
export function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.rol)) {
      return res.status(403).json({ error: "Prohibido" });
    }
    next();
  };
}
export function protect(req, res, next) {
  const hdr = req.headers.authorization || "";
  const token = hdr.startsWith("Bearer ") ? hdr.slice(7) : null;
  if (!token) return res.status(401).json({ error: "No autorizado" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Token inválido" });
  }
}
