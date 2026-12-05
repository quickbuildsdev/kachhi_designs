import { useEffect, useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  CircularProgress,
  Divider,
  IconButton,
  LinearProgress,
  MenuItem,
  Paper,
  Step,
  StepLabel,
  Stepper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import LocalShippingRounded from "@mui/icons-material/LocalShippingRounded";
import LockRounded from "@mui/icons-material/LockRounded";
import StraightenRounded from "@mui/icons-material/StraightenRounded";
import AddRounded from "@mui/icons-material/AddRounded";
import RemoveRounded from "@mui/icons-material/RemoveRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ExpandMoreRounded from "@mui/icons-material/ExpandMoreRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import FavoriteRounded from "@mui/icons-material/FavoriteRounded";
import FavoriteBorderRounded from "@mui/icons-material/FavoriteBorderRounded";
import {
  Banners,
  ProductCard,
  ProductGrid,
  ProductRow,
  SectionHead,
} from "./components";
import { CATS, Pic, PriceTag, catOf, inr, useApp } from "./lib";

const Qty = ({ value, onChange }) => (
  <Box
    sx={{
      display: "inline-flex",
      alignItems: "center",
      border: "1.5px solid",
      borderColor: "divider",
      borderRadius: 3,
      bgcolor: "#fff",
    }}
  >
    <IconButton
      size="small"
      aria-label="Less"
      onClick={() => onChange(value - 1)}
      disabled={value <= 1}
    >
      <RemoveRounded />
    </IconButton>
    <Typography sx={{ minWidth: 28, textAlign: "center", fontWeight: 600 }}>
      {value}
    </Typography>
    <IconButton
      size="small"
      aria-label="More"
      onClick={() => onChange(value + 1)}
      disabled={value >= 10}
    >
      <AddRounded />
    </IconButton>
  </Box>
);
const twoCol = {
  display: "grid",
  gap: 3,
  gridTemplateColumns: {
    xs: "minmax(0,1fr)",
    md: "minmax(0,1.6fr) minmax(0,1fr)",
  },
  alignItems: "start",
};
const Title = ({ children }) => (
  <Typography
    variant="h4"
    sx={{ mb: 2, fontSize: { xs: "1.6rem", md: "2rem" } }}
  >
    {children}
  </Typography>
);

/* ---------------- Home ---------------- */
export function Home() {
  const { products } = useApp();
  const nav = useNavigate();
  const top = [...products].sort((a, b) => b.discount - a.discount).slice(0, 8);
  const info = [
    [<LocalShippingRounded />, "Our own delivery", "Flat ₹100"],
    [<LockRounded />, "Secure payment", "Online only"],
    [<StraightenRounded />, "Every size", "S to XXL"],
  ];
  return (
    <Box>
      <Banners />
      <Box
        sx={{
          display: "flex",
          gap: { xs: 2, md: 4 },
          overflowX: "auto",
          py: 3,
          "& > :first-of-type": { ml: "auto" },
          "& > :last-of-type": { mr: "auto" },
        }}
      >
        {CATS.map((c) => (
          <Box
            key={c.name}
            component="button"
            onClick={() => nav("/shop?cat=" + encodeURIComponent(c.name))}
            sx={{
              border: 0,
              bgcolor: "transparent",
              cursor: "pointer",
              textAlign: "center",
              flex: "0 0 auto",
              width: 84,
              fontFamily: "inherit",
              "&:hover .av": { transform: "scale(1.08)" },
            }}
          >
            <Avatar
              className="av"
              sx={{
                width: 72,
                height: 72,
                mx: "auto",
                fontSize: "2rem",
                transition: "transform .2s",
                border: "3px solid #fff",
                boxShadow: "0 4px 14px rgba(35,48,107,.25)",
                background: `radial-gradient(circle, ${c.colors[1]}aa 2px, transparent 2.5px) 0 0/14px 14px, ${c.colors[0]}`,
              }}
            >
              {c.emoji}
            </Avatar>
            <Typography
              sx={{
                fontSize: ".8rem",
                fontWeight: 600,
                mt: 0.8,
                lineHeight: 1.2,
              }}
            >
              {c.name}
            </Typography>
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: 1.5,
          mb: 1,
        }}
      >
        {info.map(([ic, a, b]) => (
          <Paper
            key={a}
            variant="outlined"
            sx={{
              p: { xs: 1.2, md: 2 },
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              flexDirection: { xs: "column", sm: "row" },
              textAlign: { xs: "center", sm: "left" },
              color: "primary.main",
            }}
          >
            {ic}
            <Box>
              <Typography
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: ".78rem", md: "1rem" },
                  lineHeight: 1.2,
                }}
              >
                {a}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {b}
              </Typography>
            </Box>
          </Paper>
        ))}
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(3,minmax(0,1fr))",
          gap: 1.5,
          mt: 3,
        }}
      >
        {[
          ["Under ₹999", "/shop?max=999", "#b8326e"],
          ["Under ₹1499", "/shop?max=1499", "#1f7a6d"],
          ["30% off or more", "/shop?off=30", "#23306b"],
        ].map(([t, to, c]) => (
          <Box
            key={t}
            component={Link}
            to={to}
            sx={{
              p: { xs: 1.5, md: 3 },
              borderRadius: 3,
              color: "#fff",
              textDecoration: "none",
              textAlign: "center",
              fontFamily: "Fraunces",
              fontWeight: 700,
              fontSize: { xs: ".95rem", md: "1.4rem" },
              background: `radial-gradient(circle, #ffffff40 1.5px, transparent 2px) 0 0/16px 16px, ${c}`,
              transition: "transform .2s",
              "&:hover": { transform: "translateY(-3px)" },
            }}
          >
            {t}
          </Box>
        ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          mt: 4,
          mb: 1.5,
        }}
      >
        <Typography variant="h5">Biggest discounts</Typography>
        <Button component={Link} to="/shop?sort=off">
          See all
        </Button>
      </Box>
      <ProductRow list={top} />
      {CATS.map((c) => {
        const l = products.filter((p) => p.category === c.name);
        return l.length ? (
          <Box key={c.name}>
            <SectionHead cat={c.name} count={l.length} />
            <ProductRow list={l} />
          </Box>
        ) : null;
      })}
    </Box>
  );
}

/* ---------------- Shop ---------------- */
export function Shop() {
  const { products } = useApp();
  const [sp, setSp] = useSearchParams();
  const cat = sp.get("cat") || "All",
    q = sp.get("q") || "",
    sort = sp.get("sort") || "",
    max = +sp.get("max") || 0,
    minoff = +sp.get("off") || 0;
  const set = (k, v) => {
    const n = new URLSearchParams(sp);
    v ? n.set(k, v) : n.delete(k);
    setSp(n, { replace: true });
  };
  let list = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      p.name.toLowerCase().includes(q.toLowerCase()) &&
      (!max || p.price <= max) &&
      (!minoff || p.discount >= minoff),
  );
  if (sort === "lo") list.sort((a, b) => a.price - b.price);
  if (sort === "hi") list.sort((a, b) => b.price - a.price);
  if (sort === "off") list.sort((a, b) => b.discount - a.discount);
  const quick = [
    ["Under ₹999", "max", "999"],
    ["Under ₹1499", "max", "1499"],
    ["30% off or more", "off", "30"],
  ];
  return (
    <Box>
      {cat !== "All" ? <SectionHead cat={cat} /> : <Title>All products</Title>}
      <Box
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 1,
          alignItems: "center",
        }}
      >
        {["All", ...CATS.map((c) => c.name)].map((n) => (
          <Chip
            key={n}
            label={n}
            clickable
            color="primary"
            variant={cat === n ? "filled" : "outlined"}
            onClick={() => set("cat", n === "All" ? "" : n)}
            sx={{ fontWeight: 600, flex: "0 0 auto" }}
          />
        ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 1,
          overflowX: "auto",
          pb: 1.5,
          alignItems: "center",
        }}
      >
        {quick.map(([l, k, v]) => (
          <Chip
            key={l}
            label={l}
            clickable
            size="small"
            color="secondary"
            variant={sp.get(k) === v ? "filled" : "outlined"}
            onClick={() => set(k, sp.get(k) === v ? "" : v)}
            sx={{ flex: "0 0 auto" }}
          />
        ))}
      </Box>
      <Box
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <TextField
          size="small"
          label="Search"
          value={q}
          onChange={(e) => set("q", e.target.value)}
          sx={{ flex: 1, minWidth: 180, bgcolor: "#fff" }}
        />
        <TextField
          size="small"
          select
          label="Sort by"
          value={sort}
          onChange={(e) => set("sort", e.target.value)}
          sx={{ minWidth: 180, bgcolor: "#fff" }}
        >
          <MenuItem value="">Featured</MenuItem>
          <MenuItem value="lo">Price: low to high</MenuItem>
          <MenuItem value="hi">Price: high to low</MenuItem>
          <MenuItem value="off">Biggest discount</MenuItem>
        </TextField>
      </Box>
      <Typography color="text.secondary" sx={{ mb: 1.5 }}>
        {list.length} product{list.length === 1 ? "" : "s"}
      </Typography>
      {list.length ? (
        <ProductGrid list={list} />
      ) : (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography variant="h6">Nothing found</Typography>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            Try another word or category.
          </Typography>
          <Button variant="outlined" onClick={() => setSp({})}>
            Clear filters
          </Button>
        </Box>
      )}
    </Box>
  );
}

/* ---------------- Product ---------------- */
export const Product = () => {
  const { id } = useParams();
  return <ProductView key={id} id={+id} />;
};

function ProductView({ id }) {
  const { products, addToCart, toast, wish, toggleWish } = useApp();
  const nav = useNavigate();
  const p = products.find((x) => x.id === id);
  const [size, setSize] = useState(
    p && p.sizes.length === 1 ? p.sizes[0] : null,
  );
  const [qty, setQty] = useState(1);
  const [img, setImg] = useState(0);
  if (!p)
    return (
      <Alert severity="warning">
        Product not found. <Link to="/shop">Back to shop</Link>
      </Alert>
    );
  const imgs = p.images?.length ? p.images : [p.image];
  const label = ["Saree", "Dress Material"].includes(p.category)
    ? "Type"
    : "Size";
  const liked = wish.includes(p.id);
  const add = () => {
    if (!size) {
      toast(`Please select a ${label.toLowerCase()} first`, "warning");
      return false;
    }
    addToCart(p.id, size, qty);
    return true;
  };
  const related = products.filter(
    (x) => x.category === p.category && x.id !== p.id,
  );
  const acc = {
    disableGutters: true,
    variant: "outlined",
    sx: { borderRadius: 3, "&:before": { display: "none" }, mb: 1 },
  };
  return (
    <Box>
      <Breadcrumbs sx={{ mb: 2, fontSize: ".9rem" }}>
        <Link to="/">Home</Link>
        <Link to={"/shop?cat=" + encodeURIComponent(p.category)}>
          {p.category}
        </Link>
        <Typography
          noWrap
          sx={{ fontSize: "inherit", maxWidth: { xs: 130, sm: 320 } }}
        >
          {p.name}
        </Typography>
      </Breadcrumbs>
      <Box
        sx={{
          display: "grid",
          gap: { xs: 3, md: 5 },
          gridTemplateColumns: {
            xs: "minmax(0,1fr)",
            md: "minmax(0,1fr) minmax(0,1.1fr)",
          },
          alignItems: "start",
        }}
      >
        <Box sx={{ position: { md: "sticky" }, top: { md: 130 } }}>
          <Pic
            p={{ ...p, image: imgs[img] }}
            sx={{ borderRadius: 4, maxHeight: { md: 640 } }}
          />
          {imgs.length > 1 && (
            <Box sx={{ display: "flex", gap: 1, mt: 1.5, overflowX: "auto" }}>
              {imgs.map((src, k) => (
                <Box
                  key={k}
                  onClick={() => setImg(k)}
                  sx={{
                    width: 64,
                    flex: "0 0 64px",
                    borderRadius: 2,
                    overflow: "hidden",
                    cursor: "pointer",
                    border: "2px solid",
                    borderColor: k === img ? "primary.main" : "transparent",
                  }}
                >
                  <Pic p={{ ...p, image: src }} badge={false} />
                </Box>
              ))}
            </Box>
          )}
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ display: "flex", gap: 1, alignItems: "flex-start" }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="overline" color="text.secondary">
                {p.category}
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "1.5rem", md: "2rem" },
                  wordBreak: "break-word",
                }}
              >
                {p.name}
              </Typography>
            </Box>
            <IconButton
              aria-label="Wishlist"
              color="secondary"
              onClick={() => {
                toggleWish(p.id);
                toast(liked ? "Removed from wishlist" : "Saved to wishlist");
              }}
              sx={{ border: "1px solid", borderColor: "divider" }}
            >
              {liked ? <FavoriteRounded /> : <FavoriteBorderRounded />}
            </IconButton>
          </Box>
          <Box sx={{ mt: 1.5 }}>
            <PriceTag p={p} big />
          </Box>
          <Typography variant="caption" color="text.secondary">
            Inclusive of all taxes · You save {inr(p.mrp - p.price)}
          </Typography>
          <Divider sx={{ my: 2.5 }} />
          <Typography sx={{ fontWeight: 600, mb: 1 }}>
            Select {label.toLowerCase()}
          </Typography>
          <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 2.5 }}>
            {p.sizes.map((s) => (
              <Chip
                key={s}
                label={s}
                clickable
                color="primary"
                variant={size === s ? "filled" : "outlined"}
                onClick={() => setSize(s)}
                sx={{ fontWeight: 600, height: 40, fontSize: ".95rem" }}
              />
            ))}
          </Box>
          <Typography sx={{ fontWeight: 600, mb: 1 }}>Quantity</Typography>
          <Qty value={qty} onChange={setQty} />
          <Box sx={{ display: "flex", gap: 1.5, mt: 3, flexWrap: "wrap" }}>
            <Button
              size="large"
              variant="outlined"
              onClick={() => add() && toast("Added to cart")}
              sx={{ flex: "1 1 150px" }}
            >
              Add to cart
            </Button>
            <Button
              size="large"
              variant="contained"
              color="secondary"
              onClick={() => add() && nav("/checkout")}
              sx={{ flex: "1 1 150px" }}
            >
              Buy now
            </Button>
          </Box>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3,minmax(0,1fr))",
              gap: 1,
              mt: 3,
              textAlign: "center",
            }}
          >
            {[
              [<LocalShippingRounded />, "Delivered by our shop"],
              [<LockRounded />, "Online payment"],
              [<StraightenRounded />, "Choose your size"],
            ].map(([ic, t]) => (
              <Paper
                key={t}
                variant="outlined"
                sx={{ p: 1.2, color: "primary.main", "& svg": { mb: 0.3 } }}
              >
                {ic}
                <Typography
                  sx={{ fontSize: ".75rem", fontWeight: 600, lineHeight: 1.2 }}
                >
                  {t}
                </Typography>
              </Paper>
            ))}
          </Box>
          <Box sx={{ mt: 3 }}>
            <Accordion {...acc}>
              <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                <Typography sx={{ fontWeight: 600 }}>Description</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ wordBreak: "break-word" }}>
                  {p.description}
                </Typography>
              </AccordionDetails>
            </Accordion>
            <Accordion {...acc} defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                <Typography sx={{ fontWeight: 600 }}>
                  Product details
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ pt: 0 }}>
                <Table size="small" sx={{ tableLayout: "fixed" }}>
                  <TableBody>
                    {Object.entries(p.attrs).map(([k, v]) => (
                      <TableRow
                        key={k}
                        sx={{ "&:last-child td": { border: 0 } }}
                      >
                        <TableCell
                          sx={{
                            color: "text.secondary",
                            width: "38%",
                            px: 0,
                            verticalAlign: "top",
                          }}
                        >
                          {k}
                        </TableCell>
                        <TableCell sx={{ wordBreak: "break-word", pr: 0 }}>
                          {v}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </AccordionDetails>
            </Accordion>
            <Accordion {...acc}>
              <AccordionSummary expandIcon={<ExpandMoreRounded />}>
                <Typography sx={{ fontWeight: 600 }}>
                  Delivery and payment
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography>
                  Delivered to your address by our own shop.
                </Typography>
                <Typography>Flat ₹100 delivery on every order.</Typography>
                <Typography>
                  Payment is online only (UPI, cards, net banking).
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Box>
        </Box>
      </Box>
      {related.length > 0 && (
        <>
          <Typography variant="h5" sx={{ mt: 6, mb: 2 }}>
            More in {p.category}
          </Typography>
          <ProductRow list={related} />
        </>
      )}
    </Box>
  );
}

export function Wishlist() {
  const { products, wish } = useApp();
  const list = products.filter((p) => wish.includes(p.id));
  return (
    <Box>
      <Title>My wishlist</Title>
      {list.length ? (
        <ProductGrid list={list} />
      ) : (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography sx={{ fontSize: "3.5rem" }}>🤍</Typography>
          <Typography sx={{ mb: 2 }}>
            Tap the heart on any product to save it here.
          </Typography>
          <Button variant="contained" component={Link} to="/shop">
            Browse products
          </Button>
        </Box>
      )}
    </Box>
  );
}

/* ---------------- Cart ---------------- */
const Summary = ({ extra }) => {
  const { subtotal, delivery, total, saved } = useApp();
  const R = ({ a, b, bold }) => (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        py: 0.7,
        fontWeight: bold ? 700 : 400,
        fontSize: bold ? "1.2rem" : "1rem",
      }}
    >
      <span>{a}</span>
      <span>{b}</span>
    </Box>
  );
  return (
    <Paper
      variant="outlined"
      sx={{ p: 2.5, position: { md: "sticky" }, top: 90 }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>
        Order summary
      </Typography>
      <R a="Items total" b={inr(subtotal)} />
      <R a="Delivery" b={inr(delivery)} />
      {saved > 0 && (
        <Typography
          color="success.main"
          sx={{ fontWeight: 600, fontSize: ".9rem" }}
        >
          You are saving {inr(saved)} on this order
        </Typography>
      )}
      <Divider sx={{ my: 1.5 }} />
      <R a="You pay" b={inr(total)} bold />
      {extra}
    </Paper>
  );
};

export function Cart() {
  const { lines, setQty, remove } = useApp();
  if (!lines.length)
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <Typography sx={{ fontSize: "4rem" }}>🛍️</Typography>
        <Title>Your cart is empty</Title>
        <Button variant="contained" component={Link} to="/shop">
          Start shopping
        </Button>
      </Box>
    );
  return (
    <Box>
      <Title>Your cart</Title>
      <Box sx={twoCol}>
        <Paper variant="outlined" sx={{ p: 2 }}>
          {lines.map((l, k) => (
            <Box key={l.id + l.size}>
              {k > 0 && <Divider sx={{ my: 2 }} />}
              <Box sx={{ display: "flex", gap: 2 }}>
                <Link
                  to={`/product/${l.p.id}`}
                  style={{ width: 96, flex: "0 0 96px" }}
                >
                  <Pic p={l.p} badge={false} sx={{ borderRadius: 2 }} />
                </Link>
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, wordBreak: "break-word" }}>
                    {l.p.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mb: 0.5 }}
                  >
                    {l.size}
                  </Typography>
                  <PriceTag p={l.p} />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mt: 1,
                    }}
                  >
                    <Qty
                      value={l.qty}
                      onChange={(v) => setQty(l.id, l.size, v)}
                    />
                    <Button
                      size="small"
                      color="error"
                      startIcon={<DeleteOutlineRounded />}
                      onClick={() => remove(l.id, l.size)}
                    >
                      Remove
                    </Button>
                  </Box>
                </Box>
                <Typography sx={{ fontWeight: 700 }}>
                  {inr(l.p.price * l.qty)}
                </Typography>
              </Box>
            </Box>
          ))}
        </Paper>
        <Summary
          extra={
            <Button
              fullWidth
              size="large"
              variant="contained"
              color="secondary"
              component={Link}
              to="/checkout"
              sx={{ mt: 2 }}
            >
              Checkout
            </Button>
          }
        />
      </Box>
    </Box>
  );
}

/* ---------------- Checkout ---------------- */
export function Checkout() {
  const { user, lines, total, call, toast } = useApp();
  const nav = useNavigate();
  const [a, setA] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("addr")) || {};
    } catch {
      return {};
    }
  });
  const [err, setErr] = useState({});
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (user) setA((x) => ({ name: user.name, phone: user.phone, ...x }));
  }, [user]);
  if (!user)
    return <Navigate to="/account" state={{ from: "/checkout" }} replace />;
  if (!lines.length) return <Navigate to="/cart" replace />;
  const f = (k, label, extra = {}) => (
    <TextField
      fullWidth
      label={label}
      value={a[k] || ""}
      error={!!err[k]}
      helperText={err[k]}
      onChange={(e) => setA({ ...a, [k]: e.target.value })}
      {...extra}
    />
  );
  const submit = async () => {
    const e = {};
    if (!a.name?.trim()) e.name = "Enter your name";
    if (!/^\d{10}$/.test(a.phone || ""))
      e.phone = "Enter a 10-digit mobile number";
    if (!a.line?.trim()) e.line = "Enter your address";
    if (!a.city?.trim()) e.city = "Enter your city or village";
    if (!/^\d{6}$/.test(a.pincode || "")) e.pincode = "Enter a 6-digit pincode";
    setErr(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    localStorage.setItem("addr", JSON.stringify(a));
    try {
      const o = await call("/orders", {
        method: "POST",
        body: {
          items: lines.map(({ id, size, qty }) => ({ id, size, qty })),
          address: a,
        },
      });
      nav("/pay/" + o.orderId, { replace: true });
    } catch (x) {
      toast(x.message, "error");
      setBusy(false);
    }
  };
  return (
    <Box>
      <Title>Delivery address</Title>
      <Box sx={twoCol}>
        <Paper variant="outlined" sx={{ p: 3, display: "grid", gap: 2 }}>
          {f("name", "Full name")}
          {f("phone", "Mobile number", {
            inputProps: { inputMode: "numeric", maxLength: 10 },
          })}
          {f("line", "House no, street, area", { multiline: true, minRows: 2 })}
          <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "1fr 1fr" }}>
            {f("city", "City / Village")}
            {f("pincode", "Pincode", {
              inputProps: { inputMode: "numeric", maxLength: 6 },
            })}
          </Box>
        </Paper>
        <Summary
          extra={
            <Button
              fullWidth
              size="large"
              variant="contained"
              color="secondary"
              disabled={busy}
              onClick={submit}
              sx={{ mt: 2 }}
            >
              {busy ? "Please wait…" : `Continue to payment · ${inr(total)}`}
            </Button>
          }
        />
      </Box>
    </Box>
  );
}

/* ---------------- Payment (full page, no popups) ---------------- */
const loadRzp = () =>
  new Promise((ok, no) => {
    if (window.Razorpay) return ok();
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = ok;
    s.onerror = () =>
      no(new Error("Could not load the payment page. Check your internet."));
    document.head.appendChild(s);
  });

export function Pay() {
  const { id } = useParams();
  const nav = useNavigate();
  const { call, cfg, clearCart, toast } = useApp();
  const [o, setO] = useState(null);
  const [busy, setBusy] = useState(false);
  const [m, setM] = useState(0);
  useEffect(() => {
    call("/orders/" + id)
      .then((r) =>
        r.status === "Order placed"
          ? nav("/success/" + id, { replace: true })
          : setO(r),
      )
      .catch((e) => toast(e.message, "error"));
  }, [id]);
  if (!o)
    return (
      <Box sx={{ display: "grid", placeItems: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  const finish = async (body) => {
    try {
      await call("/orders/verify", {
        method: "POST",
        body: { orderId: id, ...body },
      });
      clearCart();
      nav("/success/" + id, { replace: true });
    } catch (e) {
      toast(e.message, "error");
      setBusy(false);
    }
  };
  const payDemo = () => {
    setBusy(true);
    setTimeout(() => finish({}), 2000);
  };
  const payReal = async () => {
    setBusy(true);
    try {
      await loadRzp();
      new window.Razorpay({
        key: cfg.razorpayKey,
        order_id: o.razorpayOrderId,
        amount: o.total * 100,
        currency: "INR",
        name: "KachhiDesign",
        prefill: { name: o.address.name, contact: o.address.phone },
        theme: { color: "#23306b" },
        handler: (r) =>
          finish({
            paymentId: r.razorpay_payment_id,
            signature: r.razorpay_signature,
          }),
        modal: { ondismiss: () => setBusy(false) },
      }).open();
    } catch (e) {
      toast(e.message, "error");
      setBusy(false);
    }
  };
  return (
    <Box sx={{ maxWidth: 560, mx: "auto" }}>
      <Title>Payment</Title>
      <Paper variant="outlined" sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            mb: 2,
          }}
        >
          <Typography color="text.secondary">Order #{o.id}</Typography>
          <Typography variant="h5">{inr(o.total)}</Typography>
        </Box>
        {cfg.demo ? (
          <>
            <Alert severity="info" sx={{ mb: 2 }}>
              Demo mode: this is a practice payment screen. No real money is
              charged.
            </Alert>
            <Tabs
              value={m}
              onChange={(_, v) => setM(v)}
              variant="fullWidth"
              sx={{ mb: 2 }}
            >
              <Tab label="UPI" />
              <Tab label="Card" />
              <Tab label="Net banking" />
            </Tabs>
            <Box sx={{ display: "grid", gap: 2, mb: 2 }}>
              {m === 0 && (
                <TextField
                  label="UPI ID"
                  placeholder="name@upi"
                  disabled={busy}
                />
              )}
              {m === 1 && (
                <>
                  <TextField
                    label="Card number"
                    placeholder="4111 1111 1111 1111"
                    disabled={busy}
                  />
                  <Box
                    sx={{
                      display: "grid",
                      gap: 2,
                      gridTemplateColumns: "1fr 1fr",
                    }}
                  >
                    <TextField
                      label="Expiry"
                      placeholder="MM/YY"
                      disabled={busy}
                    />
                    <TextField label="CVV" type="password" disabled={busy} />
                  </Box>
                </>
              )}
              {m === 2 && (
                <TextField
                  select
                  label="Choose bank"
                  defaultValue="SBI"
                  disabled={busy}
                >
                  {[
                    "SBI",
                    "HDFC Bank",
                    "ICICI Bank",
                    "Bank of Baroda",
                    "Axis Bank",
                  ].map((b) => (
                    <MenuItem key={b} value={b}>
                      {b}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            </Box>
            {busy && (
              <Box sx={{ mb: 2 }}>
                <LinearProgress />
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mt: 1 }}
                >
                  Processing payment securely…
                </Typography>
              </Box>
            )}
            <Button
              fullWidth
              size="large"
              variant="contained"
              color="secondary"
              disabled={busy}
              onClick={payDemo}
            >
              Pay {inr(o.total)}
            </Button>
          </>
        ) : (
          <>
            <Typography sx={{ mb: 2 }}>
              Pay securely with UPI, cards or net banking.
            </Typography>
            <Button
              fullWidth
              size="large"
              variant="contained"
              color="secondary"
              disabled={busy}
              onClick={payReal}
            >
              {busy ? "Opening payment…" : `Pay ${inr(o.total)}`}
            </Button>
          </>
        )}
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 0.5,
            mt: 2,
            justifyContent: "center",
          }}
        >
          <LockRounded fontSize="inherit" /> Your payment details are safe
        </Typography>
      </Paper>
    </Box>
  );
}

export function Success() {
  const { id } = useParams();
  const { call } = useApp();
  const [o, setO] = useState(null);
  useEffect(() => {
    call("/orders/" + id)
      .then(setO)
      .catch(() => {});
  }, [id]);
  return (
    <Box sx={{ maxWidth: 560, mx: "auto", textAlign: "center", py: 4 }}>
      <Avatar
        sx={{
          width: 84,
          height: 84,
          bgcolor: "success.main",
          mx: "auto",
          mb: 2,
          animation: "pop .5s ease",
          "@keyframes pop": {
            from: { transform: "scale(.3)", opacity: 0 },
            to: { transform: "scale(1)", opacity: 1 },
          },
        }}
      >
        <CheckRounded sx={{ fontSize: 48 }} />
      </Avatar>
      <Title>Order placed. Thank you!</Title>
      <Typography color="text.secondary">
        Order number <b>{id}</b>. Our shop will deliver it to your address soon.
      </Typography>
      {o && (
        <Paper variant="outlined" sx={{ p: 2.5, mt: 3, textAlign: "left" }}>
          {o.items.map((i, k) => (
            <Box
              key={k}
              sx={{ display: "flex", justifyContent: "space-between", py: 0.5 }}
            >
              <span>
                {i.name} · {i.size} × {i.qty}
              </span>
              <b>{inr(i.price * i.qty)}</b>
            </Box>
          ))}
          <Divider sx={{ my: 1 }} />
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <span>Delivery</span>
            <span>{inr(o.delivery)}</span>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 700,
            }}
          >
            <span>Paid</span>
            <span>{inr(o.total)}</span>
          </Box>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
            Delivering to: {o.address.name}, {o.address.line}, {o.address.city}{" "}
            {o.address.pincode}
          </Typography>
        </Paper>
      )}
      <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", mt: 3 }}>
        <Button variant="outlined" component={Link} to="/orders">
          My orders
        </Button>
        <Button variant="contained" component={Link} to="/shop">
          Continue shopping
        </Button>
      </Box>
    </Box>
  );
}

/* ---------------- Orders ---------------- */
const STEPS = ["Order placed", "Packed", "Out for delivery", "Delivered"];
export function Orders() {
  const { user, call, toast } = useApp();
  const [list, setList] = useState(null);
  useEffect(() => {
    if (user)
      call("/orders")
        .then(setList)
        .catch((e) => {
          toast(e.message, "error");
          setList([]);
        });
  }, [user]);
  if (!user)
    return (
      <Box sx={{ textAlign: "center", py: 10 }}>
        <Title>Log in to see your orders</Title>
        <Button
          variant="contained"
          component={Link}
          to="/account"
          state={{ from: "/orders" }}
        >
          Log in
        </Button>
      </Box>
    );
  if (!list)
    return (
      <Box sx={{ display: "grid", placeItems: "center", py: 10 }}>
        <CircularProgress />
      </Box>
    );
  return (
    <Box sx={{ maxWidth: 760, mx: "auto" }}>
      <Title>My orders</Title>
      {!list.length && (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <Typography sx={{ mb: 2 }}>
            You have not placed any orders yet.
          </Typography>
          <Button variant="contained" component={Link} to="/shop">
            Start shopping
          </Button>
        </Box>
      )}
      {list.map((o) => (
        <Paper key={o.id} variant="outlined" sx={{ p: 2.5, mb: 2 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
            <Box>
              <Typography sx={{ fontWeight: 700 }}>#{o.id}</Typography>
              <Typography variant="caption" color="text.secondary">
                {new Date(o.createdAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </Typography>
            </Box>
            <Chip color="success" size="small" label={o.status} />
          </Box>
          <Stepper
            activeStep={STEPS.indexOf(o.status) + 1}
            alternativeLabel
            sx={{ mb: 2, "& .MuiStepLabel-label": { fontSize: ".75rem" } }}
          >
            {STEPS.map((s) => (
              <Step key={s}>
                <StepLabel>{s}</StepLabel>
              </Step>
            ))}
          </Stepper>
          {o.items.map((i, k) => (
            <Box
              key={k}
              sx={{ display: "flex", justifyContent: "space-between", py: 0.3 }}
            >
              <span>
                {i.name} · {i.size} × {i.qty}
              </span>
              <span>{inr(i.price * i.qty)}</span>
            </Box>
          ))}
          <Divider sx={{ my: 1 }} />
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              fontWeight: 700,
            }}
          >
            <span>Total (incl. {inr(o.delivery)} delivery)</span>
            <span>{inr(o.total)}</span>
          </Box>
        </Paper>
      ))}
    </Box>
  );
}

/* ---------------- Account ---------------- */
export function Account() {
  const { user, login, logout, call, toast } = useApp();
  const nav = useNavigate();
  const loc = useLocation();
  const [tab, setTab] = useState(0);
  const [f, setF] = useState({ name: "", phone: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  if (user)
    return (
      <Box sx={{ maxWidth: 440, mx: "auto", textAlign: "center", py: 4 }}>
        <Avatar
          sx={{
            width: 84,
            height: 84,
            mx: "auto",
            mb: 2,
            bgcolor: "primary.main",
            fontSize: "2rem",
          }}
        >
          {user.name[0].toUpperCase()}
        </Avatar>
        <Typography variant="h5">{user.name}</Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          +91 {user.phone}
        </Typography>
        <Box sx={{ display: "grid", gap: 1.5 }}>
          <Button variant="contained" component={Link} to="/orders">
            My orders
          </Button>
          <Button
            variant="outlined"
            color="error"
            onClick={() => {
              logout();
              toast("Logged out");
            }}
          >
            Log out
          </Button>
        </Box>
      </Box>
    );
  const go = async () => {
    setBusy(true);
    setErr("");
    try {
      const d = await call("/auth/" + (tab ? "register" : "login"), {
        method: "POST",
        body: f,
      });
      login(d.token, d.user);
      toast("Welcome, " + d.user.name.split(" ")[0]);
      nav(loc.state?.from || "/", { replace: true });
    } catch (e) {
      setErr(e.message);
      setBusy(false);
    }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <Paper variant="outlined" sx={{ maxWidth: 440, mx: "auto", p: 3, mt: 3 }}>
      <Typography variant="h5" sx={{ mb: 0.5 }}>
        {tab ? "Create your account" : "Welcome back"}
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 2 }}>
        {loc.state?.from
          ? "Log in to continue with your order."
          : "Log in with your mobile number."}
      </Typography>
      <Tabs
        value={tab}
        onChange={(_, v) => {
          setTab(v);
          setErr("");
        }}
        variant="fullWidth"
        sx={{ mb: 2 }}
      >
        <Tab label="Log in" />
        <Tab label="Sign up" />
      </Tabs>
      <Box
        component="form"
        onSubmit={(e) => {
          e.preventDefault();
          go();
        }}
        sx={{ display: "grid", gap: 2 }}
      >
        {tab === 1 && (
          <TextField label="Your name" value={f.name} onChange={set("name")} />
        )}
        <TextField
          label="Mobile number"
          value={f.phone}
          onChange={set("phone")}
          inputProps={{ inputMode: "numeric", maxLength: 10 }}
        />
        <TextField
          label="Password"
          type="password"
          value={f.password}
          onChange={set("password")}
          helperText={tab ? "At least 6 characters" : ""}
        />
        {err && <Alert severity="error">{err}</Alert>}
        <Button type="submit" size="large" variant="contained" disabled={busy}>
          {busy ? "Please wait…" : tab ? "Create account" : "Log in"}
        </Button>
      </Box>
    </Paper>
  );
}
