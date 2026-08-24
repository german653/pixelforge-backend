import { Router } from "express";
import {
  actualizarProducto,
  comprarProductos,
  crearProducto,
  eliminarProducto,
  listarProductos,
  obtenerProducto,
} from "../controllers/productoController.js";
import { requireAuth, requireAdmin } from "../middlewares/auth.js";

const router = Router();

router.get("/", listarProductos);
router.get("/:id", obtenerProducto);

// Compra: descuenta stock - accesible para todos los usuarios
router.post("/comprar", comprarProductos);

// ABM protegido por rol admin
router.post("/", requireAuth, requireAdmin, crearProducto);
router.put("/:id", requireAuth, requireAdmin, actualizarProducto);
router.delete("/:id", requireAuth, requireAdmin, eliminarProducto);

export default router;
