import React, { useMemo, useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  UserRound,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ArrowUpRight,
  SlidersHorizontal,
  Truck,
  ShieldCheck,
  RotateCcw,
  Headphones,
  Wrench,
  Settings2,
  Disc3,
  Zap,
  CarFront,
  Droplets,
  Filter,
  PackageCheck,
  Star,
  Plus,
  Minus,
  Trash2,
  Check,
  Clock3,
  MapPin,
  Phone,
  Mail,
  LockKeyhole,
  Gauge,
  Fuel,
  Box,
  Sparkles,
  ArrowRight,
  ClipboardList,
  LogOut,
  CircleUserRound,
  BadgePercent,
  ListFilter,
  CircleHelp,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

const categories = [
  {
    name: "Двигатель",
    count: "2 480 товаров",
    icon: Settings2,
    color: "orange",
  },
  { name: "Трансмиссия", count: "860 товаров", icon: Gauge, color: "slate" },
  { name: "Подвеска", count: "1 320 товаров", icon: Wrench, color: "orange" },
  {
    name: "Тормозная система",
    count: "940 товаров",
    icon: Disc3,
    color: "slate",
  },
  { name: "Электрика", count: "1 150 товаров", icon: Zap, color: "orange" },
  {
    name: "Кузовные детали",
    count: "760 товаров",
    icon: CarFront,
    color: "slate",
  },
  {
    name: "Масла и жидкости",
    count: "530 товаров",
    icon: Droplets,
    color: "orange",
  },
  {
    name: "Фильтры и расходники",
    count: "1 890 товаров",
    icon: Filter,
    color: "slate",
  },
];

const products = [
  {
    id: 1,
    title: "Автозапчасть 1",
    brand: "HONDA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Тормозная система",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 2,
    title: "Автозапчасть 2",
    brand: "HONDA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Двигатель",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 3,
    title: "Автозапчасть 3",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Тормозная система",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 4,
    title: "Автозапчасть 4",
    brand: "HONDA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Двигатель",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 5,
    title: "Автозапчасть 5",
    brand: "BMW",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Двигатель",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 6,
    title: "Автозапчасть 6",
    brand: "BMW",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Трансмиссия",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 7,
    title: "Автозапчасть 7",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Тормозная система",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 8,
    title: "Автозапчасть 8",
    brand: "BMW",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Трансмиссия",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 9,
    title: "Автозапчасть 9",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Подвеска",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 10,
    title: "Подвеска",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Трансмиссия",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 5%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 11,
    title: "Автозапчасть 11",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Подвеска",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 12,
    title: "Автозапчасть 12",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Электрика",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 13,
    title: "Автозапчасть 13",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Электрика",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 14,
    title: "Автозапчасть 14",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Электрика",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 15,
    title: "Автозапчасть 15",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Кузовные детали",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 16,
    title: "Автозапчасть 16",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Кузовные детали",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 17,
    title: "Автозапчасть 17",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Кузовные детали",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 18,
    title: "Автозапчасть 18",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Масла и жидкости",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 19,
    title: "Автозапчасть 19",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Масла и жидкости",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 20,
    title: "Автозапчасть 2",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Фильтры и расходники",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
  {
    id: 21,
    title: "Автозапчасть 21",
    brand: "TOYOTA",
    article: "P 23 089",
    price: 5000,
    oldPrice: 5200,
    category: "Фильтры и расходники",
    stock: 25,
    rating: 4.9,
    reviews: 28,
    tag: "Скидка 10%",
    fit: "Toyota Camry, RAV4",
    image: "",
    description: "Описание",
  },
];

const formatPrice = (value) =>
  new Intl.NumberFormat("ru-RU").format(value) + " ₽";

function BrandLogo() {
  return <span className="brand-word">ВАШ ЛОГОТИП</span>;
}

function Header({
  onNavigate,
  activePage,
  cartCount,
  favoriteCount,
  onOpenCart,
  onOpenAccount,
  search,
  setSearch,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <>
      <div className="topline">
        <div className="container topline-inner">
          <span>
            <MapPin size={13} /> Доставка по всей России
          </span>
          <div>
            <span>Пн–Пт 9:00–20:00 · Сб–Вс 10:00–18:00</span>
            <a href="tel:+78005553535">
              <Phone size={13} /> 8 800 555-35-35
            </a>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container header-main">
          <button
            className="mobile-menu icon-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Открыть меню"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
          <button className="logo-button" onClick={() => onNavigate("home")}>
            <BrandLogo />
          </button>
          <div className="header-search">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Название, артикул или VIN-код"
            />
            <kbd>Ctrl K</kbd>
            <button onClick={() => onNavigate("catalog")}>Найти</button>
          </div>
          <div className="header-actions">
            <button
              className="header-action"
              onClick={() => onNavigate("favorites")}
            >
              <span className="action-icon">
                <Heart size={20} />
                {favoriteCount > 0 && <i>{favoriteCount}</i>}
              </span>
              <span>Избранное</span>
            </button>
            <button className="header-action" onClick={onOpenAccount}>
              <span className="action-icon">
                <UserRound size={20} />
              </span>
              <span>Войти</span>
            </button>
            <button className="header-action cart-action" onClick={onOpenCart}>
              <span className="action-icon">
                <ShoppingCart size={21} />
                {cartCount > 0 && <i>{cartCount}</i>}
              </span>
              <span>Корзина</span>
            </button>
          </div>
        </div>
        <div className={`nav-wrap ${menuOpen ? "nav-open" : ""}`}>
          <nav className="container nav">
            <button
              className={activePage === "catalog" ? "active" : ""}
              onClick={() => {
                onNavigate("catalog");
                setMenuOpen(false);
              }}
            >
              <Menu size={17} /> Каталог запчастей
            </button>
            <a href="#parts-search">Подбор по авто</a>
            <a href="#container section special-offers">
              Акции и скидки <span className="nav-sale">−20%</span>
            </a>

            <a href="tel:+78005553535" className="nav-contact">
              <Headphones size={16} /> Помощь с подбором
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}

function VehiclePicker({ compact = false }) {
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [engine, setEngine] = useState("");
  const [showResult, setShowResult] = useState(false);
  return (
    <div className={`vehicle-picker ${compact ? "compact" : ""}`}>
      <div className="picker-head">
        <div className="picker-icon">
          <CarFront size={21} />
        </div>
        <div>
          <strong>Подбор по автомобилю</strong>
          <span>Найдём запчасти, которые точно подойдут</span>
        </div>
        <span className="picker-step">01 / 04</span>
      </div>
      <div className="picker-fields">
        <label>
          <span>Марка автомобиля</span>
          <select
            value={brand}
            onChange={(e) => {
              setBrand(e.target.value);
              setModel("");
              setShowResult(false);
            }}
          >
            <option value="">Выберите марку</option>
            <option>Toyota</option>
            <option>BMW</option>
            <option>Volkswagen</option>
            <option>Kia</option>
            <option>Hyundai</option>
            <option>Renault</option>
            <option>Mercedes-Benz</option>
          </select>
          <ChevronDown size={15} />
        </label>
        <label>
          <span>Модель</span>
          <select
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setShowResult(false);
            }}
            disabled={!brand}
          >
            <option value="">Выберите модель</option>
            {(brand === "Toyota"
              ? ["Camry", "Corolla", "RAV4", "Land Cruiser"]
              : brand === "BMW"
                ? ["3 Series", "5 Series", "X3", "X5"]
                : brand === "Volkswagen"
                  ? ["Polo", "Golf", "Passat", "Tiguan"]
                  : ["Rio", "Solaris", "Duster", "C-Class"]
            ).map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
        <label>
          <span>Год выпуска</span>
          <select
            value={year}
            onChange={(e) => {
              setYear(e.target.value);
              setShowResult(false);
            }}
          >
            <option value="">Год</option>
            {Array.from({ length: 28 }, (_, i) => String(2026 - i)).map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          <ChevronDown size={15} />
        </label>
        <label>
          <span>Запчасть</span>
          <select
            value={engine}
            onChange={(e) => {
              setEngine(e.target.value);
              setShowResult(false);
            }}
          >
            <option value="">Любая</option>
            <option>Двигатель</option>
            <option>Трансмиссия</option>
            <option>Тормозная система</option>
            <option>Кузовные детали"</option>
            <option>Масла и жидкости</option>
            <option>Фильтры и расходники</option>
          </select>
          <ChevronDown size={15} />
        </label>
        <button
          className="btn-primary picker-submit"
          onClick={() => setShowResult(true)}
          disabled={!brand || !model || !year}
        >
          Подобрать <ArrowRight size={17} />
        </button>
      </div>
      {showResult && (
        <div className="picker-result">
          <CheckCircle2 size={16} /> Автомобиль:{" "}
          <b>
            {brand} {model}, {year}
          </b>
          . Так как это демо режим, то подбор запчастей пока не работает
        </div>
      )}
      <div className="picker-foot">
        <span>
          <ShieldCheck size={14} /> Только совместимые запчасти
        </span>
        <span>
          Не знаете данные авто? <a href="#help">Поможем подобрать</a>
        </span>
      </div>
    </div>
  );
}

function ProductCard({ product, onOpen, isFavorite, onFavorite, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap" onClick={() => onOpen(product)}>
        {product.tag && (
          <span
            className={`product-tag ${product.tag.includes("−") || product.tag === "Выгодно" ? "tag-orange" : ""}`}
          >
            {product.tag}
          </span>
        )}
        <button
          className={`favorite-btn ${isFavorite ? "favorited" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(product.id);
          }}
          aria-label="В избранное"
        >
          <Heart size={17} fill={isFavorite ? "currentColor" : "none"} />
        </button>
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement.classList.add("image-fallback");
          }}
        />
        <div className="image-fallback-mark">
          <Wrench size={34} />
        </div>
        <span className="image-open">
          Быстрый просмотр <ArrowUpRight size={13} />
        </span>
      </div>
      <div className="product-info">
        <div className="product-brand">
          {product.brand} <span>· {product.article}</span>
        </div>
        <button className="product-title" onClick={() => onOpen(product)}>
          {product.title}
        </button>
        <div className="product-fit">
          <CarFront size={13} /> {product.fit}
        </div>
        <div className="product-rating">
          <Star size={13} fill="currentColor" />{" "}
          <b>{product.rating.toFixed(1)}</b>
          <span>({product.reviews} отзывов)</span>
          <i />{" "}
          <span className="stock">
            <span /> В наличии
          </span>
        </div>
        <div className="product-buy">
          <div className="price-block">
            <strong>{formatPrice(product.price)}</strong>
            {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
          </div>
          <button
            className="add-cart-btn"
            onClick={() => onAdd(product)}
            aria-label="Добавить в корзину"
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </article>
  );
}

function CategoryCard({ category, onClick, index }) {
  const Icon = category.icon;
  return (
    <button
      className={`category-card category-${index}`}
      onClick={() => onClick(category.name)}
    >
      <span className={`category-icon ${category.color}`}>
        <Icon size={24} />
      </span>
      <span className="category-text">
        <b>{category.name}</b>
        <small>{category.count}</small>
      </span>
      <ArrowUpRight className="category-arrow" size={17} />
    </button>
  );
}
function PartsSearch({ onNavigate, search, setSearch }) {
  const [mode, setMode] = useState("name");
  const [vin, setVin] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    if (mode === "vin") {
      const normalizedVin = vin.trim().toUpperCase();

      if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(normalizedVin)) {
        setMessage("Введите корректный VIN-код из 17 символов");
        return;
      }

      setMessage(
        "VIN принят. Автоматический подбор станет доступен после подключения backend.",
      );
      return;
    }

    if (!search.trim()) {
      setMessage("Введите название или артикул запчасти");
      return;
    }

    setSearch(search.trim());
    onNavigate("catalog");
  };

  return (
    <section id="parts-search" className="parts-search">
      <div className="parts-search-heading">
        <div>
          <div className="eyebrow dark-eyebrow">БЫСТРЫЙ ПОИСК</div>
          <h2>
            Найдите нужную <em>запчасть</em>
          </h2>
          <p>По названию, артикулу или VIN-коду автомобиля</p>
        </div>

        <div className="parts-search-icon">
          <Search size={27} />
        </div>
      </div>

      <div className="parts-search-tabs">
        <button
          type="button"
          className={mode === "name" ? "active" : ""}
          onClick={() => {
            setMode("name");
            setMessage("");
          }}
        >
          По названию
        </button>

        <button
          type="button"
          className={mode === "article" ? "active" : ""}
          onClick={() => {
            setMode("article");
            setMessage("");
          }}
        >
          По артикулу
        </button>

        <button
          type="button"
          className={mode === "vin" ? "active" : ""}
          onClick={() => {
            setMode("vin");
            setMessage("");
          }}
        >
          По VIN-коду
        </button>
      </div>

      <form className="parts-search-form" onSubmit={handleSubmit}>
        <Search size={21} />

        <input
          value={mode === "vin" ? vin : search}
          onChange={(e) => {
            if (mode === "vin") {
              setVin(e.target.value.toUpperCase().slice(0, 17));
            } else {
              setSearch(e.target.value);
            }
            setMessage("");
          }}
          placeholder={
            mode === "vin"
              ? "Введите 17-значный VIN-код автомобиля"
              : mode === "article"
                ? "Например, P 23 089"
                : "Например, тормозные колодки"
          }
        />

        <button className="btn-primary" type="submit">
          Найти запчасти <ArrowRight size={17} />
        </button>
      </form>

      {message && (
        <div className="parts-search-message">
          <CheckCircle2 size={16} />
          {message}
        </div>
      )}

      <div className="parts-search-footer">
        <span>
          <ShieldCheck size={15} /> Помощь с подбором совместимых деталей
        </span>
        <a href="tel:+78005553535">
          Не нашли нужное? Свяжитесь с нами
          <ChevronRight size={15} />
        </a>
      </div>
    </section>
  );
}
function SpecialOffers({ onNavigate }) {
  return (
    <section
      id="container section special-offers"
      className="container section special-offers"
    >
      <div className="section-heading">
        <div>
          <div className="eyebrow dark-eyebrow">ВЫГОДНЫЕ ПОКУПКИ</div>
          <h2>
            Акции и специальные <em>предложения</em>
          </h2>
        </div>

        <span className="offers-label">
          <BadgePercent size={17} /> Специально для вас
        </span>
      </div>

      <div className="offers-grid">
        <article className="offer-card offer-card-main">
          <div className="offer-card-top">
            <span className="offer-badge">ПРЕДЛОЖЕНИЕ НЕДЕЛИ</span>
            <BadgePercent size={23} />
          </div>

          <div className="offer-discount">−20%</div>

          <div className="offer-card-content">
            <h3>Масла и технические жидкости</h3>
            <p>Подготовьте автомобиль к новому сезону с выгодой.</p>
            <button onClick={() => onNavigate("catalog", "Масла и жидкости")}>
              Смотреть товары <ArrowRight size={16} />
            </button>
          </div>
        </article>

        <article className="offer-card offer-card-light">
          <div className="offer-card-top">
            <span className="offer-badge">ВЫГОДНЫЙ ВЫБОР</span>
            <Filter size={23} />
          </div>

          <div className="offer-visual-icon">
            <PackageCheck size={39} />
          </div>

          <div className="offer-card-content">
            <h3>Всё для планового ТО</h3>
            <p>Фильтры и расходники для регулярного обслуживания автомобиля.</p>
            <button
              onClick={() => onNavigate("catalog", "Фильтры и расходники")}
            >
              Перейти в каталог <ArrowRight size={16} />
            </button>
          </div>
        </article>

        <article className="offer-card offer-card-dark">
          <div className="offer-card-top">
            <span className="offer-badge">СПЕЦПРЕДЛОЖЕНИЕ</span>
            <Disc3 size={23} />
          </div>

          <div className="offer-visual-icon">
            <Wrench size={39} />
          </div>

          <div className="offer-card-content">
            <h3>Тормозная система</h3>
            <p>Подберите необходимые детали для уверенного движения.</p>
            <button onClick={() => onNavigate("catalog", "Тормозная система")}>
              Выбрать запчасти <ArrowRight size={16} />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
function HomePage({
  onNavigate,
  onProductOpen,
  favorites,
  onFavorite,
  onAdd,
  search,
  setSearch,
}) {
  const [activeCategory, setActiveCategory] = useState("Все товары");
  const filtered = products
    .filter(
      (p) =>
        (activeCategory === "Все товары" || p.category === activeCategory) &&
        (!search ||
          `${p.title} ${p.article} ${p.brand}`
            .toLowerCase()
            .includes(search.toLowerCase())),
    )
    .slice(0, 4);
  return (
    <>
      <main>
        <section className="hero-section">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow">
                <span /> МАГАЗИН АВТОЗАПЧАСТЕЙ №1
              </div>
              <h1>
                Точные детали.
                <br />
                <em>Надёжный</em> путь.
              </h1>
              <p>
                Автозапчасти для тех, кто ценит качество, своё время и
                уверенность на дороге.
              </p>
              <div className="hero-buttons">
                <button
                  className="btn-primary"
                  onClick={() => onNavigate("catalog")}
                >
                  Перейти в каталог <ArrowRight size={17} />
                </button>
                <button
                  className="btn-text"
                  onClick={() =>
                    document
                      .getElementById("vehicle-search")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Подобрать по авто <ChevronRight size={17} />
                </button>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars">
                  <span>А</span>
                  <span>М</span>
                  <span>И</span>
                  <span>+</span>
                </div>
                <div>
                  <div className="proof-stars">
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                    <Star />
                  </div>
                  <b>4.9 из 5</b>
                  <small>по отзывам покупателей</small>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image" />
              <div className="hero-image-shade" />
              <div className="hero-visual-label">
                <span>ВАШ БРЕНД / 2026</span>
                <b>
                  Детали, которым
                  <br />
                  можно доверять
                </b>
              </div>

              <div className="hero-index">
                01 <span>/</span> 04
              </div>
            </div>
          </div>
        </section>
        <section className="container parts-search-section">
          <PartsSearch
            onNavigate={onNavigate}
            search={search}
            setSearch={setSearch}
          />
        </section>
        <section className="container vehicle-section" id="vehicle-search">
          <VehiclePicker />
        </section>
        <section className="container section categories-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">НАШ АССОРТИМЕНТ</div>
              <h2>
                Категории <em>запчастей</em>
              </h2>
            </div>
            <button
              className="link-arrow"
              onClick={() => onNavigate("catalog")}
            >
              Весь каталог <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="categories-grid">
            {categories.map((c, i) => (
              <CategoryCard
                key={c.name}
                category={c}
                index={i}
                onClick={(name) => onNavigate("catalog", name)}
              />
            ))}
          </div>
        </section>
        <section className="promo-section">
          <div className="container promo-inner">
            <div className="promo-copy">
              <span className="promo-kicker">
                <BadgePercent size={15} /> ПРЕДЛОЖЕНИЕ НЕДЕЛИ
              </span>
              <h2>
                Подготовь авто
                <br />к новому сезону
              </h2>
              <p>Скидки до 20% на фильтры, масла и технические жидкости</p>
              <button
                className="btn-light"
                onClick={() => onNavigate("catalog", "Масла и жидкости")}
              >
                Выбрать товары <ArrowRight size={17} />
              </button>
            </div>
            <div className="promo-art">
              <div className="promo-disc disc-one" />
              <div className="promo-disc disc-two" />
              <div className="promo-number">
                −20<span>%</span>
              </div>
              <div className="promo-caption">
                SEASON
                <br />
                SALE / 2026
              </div>
            </div>
          </div>
        </section>

        <SpecialOffers onNavigate={onNavigate} />

        <section className="benefits-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">ПОЧЕМУ ВЫБИРАЮТ НАС?</div>
                <h2>
                  Мы - сервис, на который
                  <br />
                  <em>можно положиться</em>
                </h2>
              </div>
              <p className="benefits-intro">
                Мы не просто продаём запчасти — мы помогаем
                <br />
                сделать обслуживание автомобиля проще.
              </p>
            </div>
            <div className="benefits-grid">
              <div className="benefit">
                <span>
                  <ShieldCheck size={24} />
                </span>
                <b>Проверенное качество</b>
                <p>
                  Работаем с официальными поставщиками и проверенными брендами
                </p>
                <small>01 / КАЧЕСТВО</small>
              </div>
              <div className="benefit">
                <span>
                  <Truck size={24} />
                </span>
                <b>Быстрая доставка</b>
                <p>
                  Отправляем заказы по всей России удобными транспортными
                  компаниями
                </p>
                <small>02 / ЛОГИСТИКА</small>
              </div>
              <div className="benefit">
                <span>
                  <RotateCcw size={24} />
                </span>
                <b>Лёгкий возврат</b>
                <p>
                  Поможем оформить возврат или обмен в соответствии с правилами
                  магазина
                </p>
                <small>03 / ЗАБОТА</small>
              </div>
              <div className="benefit">
                <span>
                  <Headphones size={24} />
                </span>
                <b>Экспертная помощь</b>
                <p>Подскажем с подбором, артикулами и совместимостью деталей</p>
                <small>04 / ПОДДЕРЖКА</small>
              </div>
            </div>
          </div>
        </section>

        <section className="container section popular-section">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">ВЫБИРАЮТ ПОКУПАТЕЛИ</div>
              <h2>
                Популярные <em>товары</em>
              </h2>
            </div>
            <button
              className="link-arrow"
              onClick={() => onNavigate("catalog")}
            >
              Смотреть все <ArrowUpRight size={17} />
            </button>
          </div>
          <div className="product-tabs">
            {[
              "Все товары",
              "Двигатель",
              "Подвеска",
              "Тормозная система",
              "Фильтры и расходники",
            ].map((t) => (
              <button
                key={t}
                className={activeCategory === t ? "selected" : ""}
                onClick={() => setActiveCategory(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="products-grid">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onOpen={onProductOpen}
                isFavorite={favorites.includes(p.id)}
                onFavorite={onFavorite}
                onAdd={onAdd}
              />
            ))}
          </div>
        </section>

        <section className="container section newsletter-section">
          <div className="newsletter-box">
            <div>
              <div className="eyebrow">ОСТАВАЙТЕСЬ НА СВЯЗИ</div>
              <h2>
                Полезное — <em>на почту</em>
              </h2>
              <p>Акции, новинки и советы по уходу за автомобилем. Без спама.</p>
            </div>
            <Newsletter />
          </div>
        </section>
      </main>
    </>
  );
}

function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  return (
    <form
      className="newsletter-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (email.includes("@")) setDone(true);
      }}
    >
      <div>
        <Mail size={17} />
        <input
          type="email"
          placeholder="Ваш e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button className="btn-primary">
        {done ? "Вы подписаны" : "Подписаться"}{" "}
        {done ? <Check size={16} /> : <ArrowRight size={16} />}
      </button>
      {done && (
        <small className="newsletter-success">
          Спасибо! Вы добавлены в демо-рассылку.
        </small>
      )}
    </form>
  );
}

function CatalogPage({
  onProductOpen,
  favorites,
  onFavorite,
  onAdd,
  initialCategory,
  search,
  setSearch,
}) {
  const [category, setCategory] = useState(initialCategory || "Все категории");
  const [brand, setBrand] = useState("Все производители");
  const [availability, setAvailability] = useState(true);
  const [compatible, setCompatible] = useState(false);
  const [maxPrice, setMaxPrice] = useState(20000);
  const [sort, setSort] = useState("popular");
  const [mobileFilters, setMobileFilters] = useState(false);
  const filtered = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "Все категории" || p.category === category) &&
        (brand === "Все производители" || p.brand === brand) &&
        p.price <= maxPrice &&
        (!availability || p.stock > 0) &&
        (!compatible || /toyota|подбор по допуску/i.test(p.fit)) &&
        (!search ||
          `${p.title} ${p.article} ${p.brand}`
            .toLowerCase()
            .includes(search.toLowerCase())),
    );
    if (sort === "cheap") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "expensive")
      list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, brand, maxPrice, availability, search, sort]);
  return (
    <main className="catalog-page container">
      <div className="breadcrumbs">
        <span>Главная</span>
        <ChevronRight size={13} />
        <b>Каталог запчастей</b>
      </div>
      <div className="catalog-head">
        <div>
          <div className="eyebrow dark-eyebrow">ВАШ БРЕНД / КАТАЛОГ</div>
          <h1>
            Каталог <em>запчастей</em>
          </h1>
          <p>Найдите нужную деталь среди тысяч проверенных позиций</p>
        </div>
        <div className="catalog-head-note">
          <span>12 000+</span>
          <small>товаров в каталоге</small>
        </div>
      </div>
      <div className="catalog-search">
        <Search size={19} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Поиск по названию, артикулу или бренду"
        />
        <button onClick={() => setSearch("")}>
          <X size={15} /> Очистить
        </button>
      </div>
      <div className="catalog-layout">
        <aside
          className={`filters-sidebar ${mobileFilters ? "filters-open" : ""}`}
        >
          <div className="filter-head">
            <b>
              <SlidersHorizontal size={17} /> Фильтры
            </b>
            <button
              onClick={() => {
                setCategory("Все категории");
                setBrand("Все производители");
                setMaxPrice(20000);
                setAvailability(true);
                setCompatible(false);
              }}
            >
              Сбросить
            </button>
            <button
              className="filters-close"
              onClick={() => setMobileFilters(false)}
            >
              <X />
            </button>
          </div>
          <div className="filter-group">
            <b>Категория</b>
            <div className="filter-options category-options">
              <button
                className={category === "Все категории" ? "active" : ""}
                onClick={() => setCategory("Все категории")}
              >
                Все категории <span>{products.length}</span>
              </button>
              {categories.map((c) => (
                <button
                  key={c.name}
                  className={category === c.name ? "active" : ""}
                  onClick={() => setCategory(c.name)}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group">
            <b>Цена, ₽</b>
            <div className="price-range-labels">
              <span>0 ₽</span>
              <span>{formatPrice(maxPrice)}</span>
            </div>
            <input
              className="range-input"
              type="range"
              min="500"
              max="20000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <div className="price-inputs">
              <span>от 0</span>
              <span>до {maxPrice.toLocaleString("ru-RU")}</span>
            </div>
          </div>
          <div className="filter-group">
            <b>Производитель</b>
            <select
              className="filter-select"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
            >
              <option>Все производители</option>
              {[...new Set(products.map((p) => p.brand))].sort().map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <b>Наличие</b>
            <label className="check-line">
              <input
                type="checkbox"
                checked={availability}
                onChange={(e) => setAvailability(e.target.checked)}
              />{" "}
              Только в наличии
            </label>
          </div>
          <div className="filter-group">
            <b>Совместимость</b>
            <label className="check-line">
              <input
                type="checkbox"
                checked={compatible}
                onChange={(e) => setCompatible(e.target.checked)}
              />{" "}
              Подходит моему авто
            </label>
            <small className="filter-hint">
              Сохраните автомобиль в личном кабинете для точного подбора
            </small>
          </div>
          <div className="filter-help">
            <Headphones size={19} />
            <b>Нужна помощь?</b>
            <span>Подберём деталь по VIN-коду</span>
            <a href="tel:+78005553535">8 800 555-35-35</a>
          </div>
        </aside>
        <section className="catalog-results">
          <div className="catalog-tools">
            <button
              className="mobile-filter-btn"
              onClick={() => setMobileFilters(true)}
            >
              <SlidersHorizontal size={16} /> Фильтры
            </button>
            <span>
              Найдено <b>{filtered.length}</b> товаров
            </span>
            <label>
              Сортировка{" "}
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="popular">По популярности</option>
                <option value="cheap">Сначала дешевле</option>
                <option value="expensive">Сначала дороже</option>
                <option value="rating">По рейтингу</option>
              </select>
              <ChevronDown size={14} />
            </label>
          </div>
          {filtered.length ? (
            <div className="products-grid catalog-products">
              {filtered.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onOpen={onProductOpen}
                  isFavorite={favorites.includes(p.id)}
                  onFavorite={onFavorite}
                  onAdd={onAdd}
                />
              ))}
            </div>
          ) : (
            <div className="empty-results">
              <Search size={28} />
              <b>Ничего не найдено</b>
              <p>Попробуйте изменить запрос или параметры фильтрации</p>
              <button
                className="btn-primary"
                onClick={() => {
                  setSearch("");
                  setCategory("Все категории");
                  setBrand("Все производители");
                  setMaxPrice(20000);
                }}
              >
                Сбросить фильтры
              </button>
            </div>
          )}
          <div className="catalog-bottom-note">
            <ShieldCheck size={17} /> Все товары проходят проверку перед
            отправкой
          </div>
        </section>
      </div>
    </main>
  );
}

function ProductModal({ product, onClose, onAdd, isFavorite, onFavorite }) {
  const [tab, setTab] = useState("description");
  if (!product) return null;
  const analogs = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 2);
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={20} />
        </button>
        <div className="modal-breadcrumb">
          Каталог <ChevronRight size={12} /> {product.category}
        </div>
        <div className="product-modal-grid">
          <div className="modal-photo">
            <span className="modal-photo-label">{product.brand}</span>
            <img src={product.image} alt={product.title} />
            <div className="modal-photo-caption">ФОТО ТОВАРА / 01</div>
          </div>
          <div className="modal-product-content">
            <div className="product-brand">
              {product.brand} <span>· Артикул {product.article}</span>
            </div>
            <h2>{product.title}</h2>
            <div className="modal-rating">
              <Star size={15} fill="currentColor" />{" "}
              <b>{product.rating.toFixed(1)}</b>{" "}
              <span>{product.reviews} отзывов</span>{" "}
              <span className="stock">
                <span /> В наличии: {product.stock} шт.
              </span>
            </div>
            <p className="modal-description">{product.description}</p>
            <div className="modal-price-row">
              <div>
                <strong>{formatPrice(product.price)}</strong>
                {product.oldPrice && <del>{formatPrice(product.oldPrice)}</del>}
              </div>
              <span>Цена за 1 шт.</span>
            </div>
            <div className="modal-delivery">
              <Truck size={17} />
              <div>
                <b>Доставка от 1 дня</b>
                <small>Самовывоз и доставка по России</small>
              </div>
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => onAdd(product)}>
                <ShoppingCart size={17} /> В корзину
              </button>
              <button
                className={`modal-fav ${isFavorite ? "favorited" : ""}`}
                onClick={() => onFavorite(product.id)}
              >
                <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="modal-tabs">
              {[
                ["description", "Описание"],
                ["specs", "Характеристики"],
                ["fit", "Совместимость"],
                ["reviews", "Отзывы"],
              ].map(([key, label]) => (
                <button
                  key={key}
                  className={tab === key ? "active" : ""}
                  onClick={() => setTab(key)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="modal-tab-content">
              {tab === "description" && (
                <p>
                  {product.description} Подходит для регулярного обслуживания и
                  ремонта автомобиля.
                </p>
              )}
              {tab === "specs" && (
                <div className="spec-list">
                  <span>Производитель</span>
                  <b>{product.brand}</b>
                  <span>Артикул</span>
                  <b>{product.article}</b>
                  <span>Категория</span>
                  <b>{product.category}</b>
                  <span>Наличие</span>
                  <b>На складе</b>
                </div>
              )}
              {tab === "fit" && (
                <p>
                  <CarFront size={15} /> {product.fit}. Перед покупкой
                  рекомендуем сверить артикул с VIN-кодом автомобиля.
                </p>
              )}
              {tab === "reviews" && (
                <p>
                  <Star size={15} fill="currentColor" /> Покупатели оценивают
                  товар на {product.rating.toFixed(1)} из 5. Здесь будут
                  отображаться реальные отзывы после подключения backend.
                </p>
              )}
            </div>
          </div>
        </div>
        {analogs.length > 0 && (
          <div className="analogs">
            <b>Похожие товары</b>
            <div>
              {analogs.map((p) => (
                <span key={p.id}>
                  {p.brand} · {p.title} <strong>{formatPrice(p.price)}</strong>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function SideDrawer({
  type,
  onClose,
  cart,
  setCart,
  favorites,
  onFavorite,
  onProductOpen,
  onNavigate,
}) {
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const isCart = type === "cart";
  const items = isCart
    ? cart
    : products.filter((p) => favorites.includes(p.id));
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  if (!type) return null;
  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <aside className="side-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <div className="eyebrow dark-eyebrow"> ВАШ БРЕНД</div>
            <h3>
              {isCart ? "Корзина" : "Избранное"} <span>({items.length})</span>
            </h3>
          </div>
          <button className="modal-close" onClick={onClose}>
            <X />
          </button>
        </div>
        {items.length ? (
          <>
            <div className="drawer-items">
              {items.map((item) => (
                <div className="drawer-item" key={item.id}>
                  <button
                    className="drawer-item-image"
                    onClick={() => {
                      onProductOpen(item);
                      onClose();
                    }}
                  >
                    <img src={item.image} alt="" />
                  </button>
                  <div className="drawer-item-info">
                    <span>
                      {item.brand} · {item.article}
                    </span>
                    <button
                      onClick={() => {
                        onProductOpen(item);
                        onClose();
                      }}
                    >
                      {item.title}
                    </button>
                    <b>{formatPrice(item.price)}</b>
                    {isCart && (
                      <div className="qty-control">
                        <button
                          onClick={() =>
                            setCart(
                              cart.map((i) =>
                                i.id === item.id
                                  ? { ...i, qty: Math.max(1, i.qty - 1) }
                                  : i,
                              ),
                            )
                          }
                        >
                          <Minus size={13} />
                        </button>
                        <span>{item.qty}</span>
                        <button
                          onClick={() =>
                            setCart(
                              cart.map((i) =>
                                i.id === item.id ? { ...i, qty: i.qty + 1 } : i,
                              ),
                            )
                          }
                        >
                          <Plus size={13} />
                        </button>
                        <button
                          className="remove-item"
                          onClick={() =>
                            setCart(cart.filter((i) => i.id !== item.id))
                          }
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                  <button
                    className="drawer-remove"
                    onClick={() =>
                      isCart
                        ? setCart(cart.filter((i) => i.id !== item.id))
                        : onFavorite(item.id)
                    }
                  >
                    <X size={15} />
                  </button>
                </div>
              ))}
            </div>
            {isCart && (
              <div className="drawer-checkout">
                <div className="promo-input">
                  <input
                    placeholder="Промокод"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                  />
                  <button onClick={() => setPromoApplied(!!promo.trim())}>
                    Применить
                  </button>
                </div>
                {promoApplied && (
                  <small className="promo-success">
                    Промокод принят в демо-режиме
                  </small>
                )}
                <div className="drawer-total">
                  <span>Итого</span>
                  <strong>{formatPrice(total)}</strong>
                </div>
                <button
                  className="btn-primary checkout-btn"
                  onClick={() => {
                    onClose();
                    onNavigate("account");
                  }}
                >
                  Перейти к оформлению <ArrowRight size={17} />
                </button>
                <small>
                  Оформление заказа будет доступно после подключения backend
                </small>
              </div>
            )}
          </>
        ) : (
          <div className="drawer-empty">
            <div>
              <Heart size={27} />
            </div>
            <b>{isCart ? "Корзина пока пуста" : "Пока ничего не добавлено"}</b>
            <p>
              {isCart
                ? "Добавьте подходящие запчасти — они появятся здесь"
                : "Сохраняйте понравившиеся товары, чтобы не потерять"}
            </p>
            <button
              className="btn-primary"
              onClick={() => {
                onClose();
                onNavigate("catalog");
              }}
            >
              Перейти в каталог <ArrowRight size={16} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

function AccountPage() {
  const [tab, setTab] = useState("orders");
  const [logged, setLogged] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("Александр Иванов");
  const [email, setEmail] = useState("alex.ivanov@mail.ru");
  const [phone, setPhone] = useState("+7 999 123-45-67");
  const [saved, setSaved] = useState(false);
  const orders = [
    {
      id: "DP-2026-01842",
      date: "12 декабря 2026",
      sum: 9480,
      status: "В пути",
      progress: 2,
      items: "Тормозные колодки, Масляный фильтр",
    },
    {
      id: "DP-2026-01591",
      date: "28 ноября 2026",
      sum: 3890,
      status: "Получен",
      progress: 3,
      items: "Моторное масло 5W-30",
    },
  ];
  if (!logged)
    return (
      <main className="container account-page">
        <div className="breadcrumbs">
          <span>Главная</span>
          <ChevronRight size={13} />
          <b>Личный кабинет</b>
        </div>
        <div className="auth-layout">
          <div className="auth-aside">
            <BrandLogo />
            <div className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</div>
            <h1>
              Ваш автомобиль.
              <br />
              <em>Ваши правила.</em>
            </h1>
            <p>
              Отслеживайте заказы, храните историю покупок и сохраняйте
              автомобили для быстрого подбора деталей.
            </p>
            <div className="auth-feature">
              <CheckCircle2 /> История заказов всегда под рукой
            </div>
            <div className="auth-feature">
              <CheckCircle2 /> Персональный подбор запчастей
            </div>
            <div className="auth-feature">
              <CheckCircle2 /> Быстрое оформление покупок
            </div>
          </div>
          <div className="auth-card">
            <div className="auth-card-top">
              <span>ВАШ БРЕНД / ACCOUNT</span>
              <span>01 — 02</span>
            </div>
            <h2>
              {authMode === "login" ? "С возвращением" : "Создать аккаунт"}
            </h2>
            <p>
              {authMode === "login"
                ? "Войдите, чтобы продолжить покупки"
                : "Заполните данные для регистрации"}
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setLogged(true);
              }}
            >
              {authMode === "register" && (
                <label>
                  Ваше имя
                  <div className="auth-input">
                    <CircleUserRound />
                    <input placeholder="Имя и фамилия" required />
                  </div>
                </label>
              )}
              <label>
                E-mail
                <div className="auth-input">
                  <Mail />
                  <input
                    type="email"
                    placeholder="name@example.com"
                    required
                    defaultValue=""
                  />
                </div>
              </label>
              {authMode === "register" && (
                <label>
                  Телефон
                  <div className="auth-input">
                    <Phone />
                    <input placeholder="+7 (___) ___-__-__" required />
                  </div>
                </label>
              )}
              <label>
                Пароль
                <div className="auth-input">
                  <LockKeyhole />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Не менее 8 символов"
                    required
                    minLength={8}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Скрыть" : "Показать"}
                  </button>
                </div>
              </label>
              {authMode === "login" && (
                <div className="auth-options">
                  <label>
                    <input type="checkbox" /> Запомнить меня
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        "Восстановление пароля доступно после подключения backend",
                      )
                    }
                  >
                    Забыли пароль?
                  </button>
                </div>
              )}
              <button className="btn-primary auth-submit">
                {authMode === "login"
                  ? "Войти в аккаунт"
                  : "Зарегистрироваться"}{" "}
                <ArrowRight size={17} />
              </button>
            </form>
            <div className="auth-switch">
              {authMode === "login" ? "Ещё нет аккаунта?" : "Уже есть аккаунт?"}{" "}
              <button
                onClick={() =>
                  setAuthMode(authMode === "login" ? "register" : "login")
                }
              >
                {authMode === "login" ? "Создать аккаунт" : "Войти"}
              </button>
            </div>
            <div className="auth-demo-note">
              Демо-вход: форма принимает любые корректные данные. Авторизация не
              сохраняется на сервере.
            </div>
          </div>
        </div>
      </main>
    );
  return (
    <main className="container account-page">
      <div className="breadcrumbs">
        <span>Главная</span>
        <ChevronRight size={13} />
        <b>Личный кабинет</b>
      </div>
      <div className="account-heading">
        <div>
          <div className="eyebrow dark-eyebrow">ВАШ БРЕНД / ACCOUNT</div>
          <h1>
            Личный <em>кабинет</em>
          </h1>
          <p>Рады видеть вас снова, Александр</p>
        </div>
        <button className="logout-btn" onClick={() => setLogged(false)}>
          <LogOut size={16} /> Выйти
        </button>
      </div>
      <div className="account-layout">
        <aside className="account-sidebar">
          <div className="account-user">
            <div className="user-avatar">АИ</div>
            <div>
              <b>Александр Иванов</b>
              <span>Покупатель с 2025 года</span>
            </div>
          </div>
          {[
            ["orders", ClipboardList, "Мои заказы"],
            ["favorites", Heart, "Избранное"],
            ["cars", CarFront, "Мои автомобили"],
            ["profile", UserRound, "Личные данные"],
          ].map(([key, Icon, label]) => (
            <button
              key={key}
              className={tab === key ? "active" : ""}
              onClick={() => setTab(key)}
            >
              <Icon size={18} />
              {label}
              <ChevronRight size={15} />
            </button>
          ))}
        </aside>
        <section className="account-content">
          {tab === "orders" && (
            <>
              <div className="account-content-head">
                <div>
                  <h2>Мои заказы</h2>
                  <p>История и статусы ваших покупок</p>
                </div>
                <span className="orders-count">2 заказа</span>
              </div>
              {orders.map((o) => (
                <div className="order-card" key={o.id}>
                  <div className="order-top">
                    <div>
                      <b>{o.id}</b>
                      <span>{o.date}</span>
                    </div>
                    <span
                      className={`order-status ${o.status === "Получен" ? "received" : ""}`}
                    >
                      {o.status}
                    </span>
                  </div>
                  <p>{o.items}</p>
                  <div className="order-bottom">
                    <b>{formatPrice(o.sum)}</b>
                    <div className="order-progress">
                      <span className={o.progress >= 1 ? "done" : ""} />
                      <span className={o.progress >= 2 ? "done" : ""} />
                      <span className={o.progress >= 3 ? "done" : ""} />
                    </div>
                    <small>
                      {o.status === "В пути"
                        ? "Ожидаемая доставка: 19 декабря"
                        : "Заказ завершён"}
                    </small>
                  </div>
                </div>
              ))}
            </>
          )}
          {tab === "favorites" && (
            <>
              <div className="account-content-head">
                <div>
                  <h2>Избранное</h2>
                  <p>Товары, которые вы сохранили</p>
                </div>
              </div>
              <div className="account-empty">
                <Heart />
                <b>Избранное синхронизируется с каталогом</b>
                <p>Добавляйте товары сердечком в карточке товара.</p>
              </div>
            </>
          )}
          {tab === "cars" && (
            <>
              <div className="account-content-head">
                <div>
                  <h2>Мои автомобили</h2>
                  <p>Сохраните автомобиль для быстрого подбора деталей</p>
                </div>
                <button
                  className="btn-primary small-btn"
                  onClick={() => alert("Добавление автомобиля — демо-действие")}
                >
                  <Plus size={16} /> Добавить авто
                </button>
              </div>
              <div className="saved-car">
                <div className="saved-car-icon">
                  <CarFront size={28} />
                </div>
                <div>
                  <b>Toyota Camry</b>
                  <span>XV70 · 2021 · 2.5 бензин</span>
                  <small>Основной автомобиль</small>
                </div>
                <button>
                  <Settings2 size={17} />
                </button>
              </div>
            </>
          )}
          {tab === "profile" && (
            <>
              <div className="account-content-head">
                <div>
                  <h2>Личные данные</h2>
                  <p>Управляйте информацией вашего профиля</p>
                </div>
              </div>
              <form
                className="profile-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSaved(true);
                }}
              >
                <label>
                  Имя и фамилия
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </label>
                <label>
                  E-mail
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </label>
                <label>
                  Номер телефона
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </label>
                <button className="btn-primary small-btn">
                  Сохранить изменения <Check size={16} />
                </button>
                {saved && (
                  <small className="save-success">
                    <CheckCircle2 size={15} /> Данные сохранены в демо-режиме
                  </small>
                )}
              </form>
            </>
          )}
        </section>
      </div>
    </main>
  );
}

function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <BrandLogo />
            <p>
              Детали, которым можно доверять.
              <br />
              Ваш надёжный партнёр в мире автозапчастей.
            </p>
            <div className="footer-social">
              <a href="#vk">vk</a>
              <a href="#tg">tg</a>
              <a href="#yt">▶</a>
            </div>
          </div>
          <div className="footer-column">
            <b>Каталог</b>
            {[
              "Двигатель",
              "Трансмиссия",
              "Подвеска",
              "Тормозная система",
              "Электрика",
            ].map((x) => (
              <button key={x} onClick={() => onNavigate("catalog", x)}>
                {x}
              </button>
            ))}
          </div>
          <div className="footer-column">
            <b>Покупателям</b>
            <a href="#delivery">Доставка и оплата</a>
            <a href="#return">Возврат и обмен</a>
            <a href="#warranty">Гарантия</a>
            <a href="#faq">Частые вопросы</a>
            <button onClick={() => onNavigate("account")}>
              Личный кабинет
            </button>
          </div>
          <div className="footer-contact">
            <b>Остались вопросы?</b>
            <a className="footer-phone" href="tel:+78005553535">
              8 800 555-35-35
            </a>
            <span>Бесплатно по России</span>
            <a href="mailto:help@ваш бренд.ru">help@ваш бренд.ru</a>
            <span>Ежедневно с 9:00 до 20:00</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 ВАШ БРЕНД. Все права защищены.</span>
          <span>Публичная оферта · Политика конфиденциальности</span>
          <span>
            Сделано с вниманием к деталям <span className="orange-dot">●</span>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [catalogCategory, setCatalogCategory] = useState("Все категории");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [drawer, setDrawer] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState("");
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const navigate = (next, category) => {
    setPage(next);
    if (category) setCatalogCategory(category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const addToCart = (product) => {
    setCart((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }],
    );
    setToast("Товар добавлен в корзину");
    window.setTimeout(() => setToast(""), 2200);
  };
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };
  return (
    <div className="app-shell">
      <Header
        onNavigate={navigate}
        activePage={page}
        cartCount={cartCount}
        favoriteCount={favorites.length}
        onOpenCart={() => setDrawer("cart")}
        onOpenAccount={() => navigate("account")}
        search={search}
        setSearch={setSearch}
      />
      {page === "home" && (
        <HomePage
          onNavigate={navigate}
          onProductOpen={setSelectedProduct}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onAdd={addToCart}
          search={search}
          setSearch={setSearch}
        />
      )}
      {page === "catalog" && (
        <CatalogPage
          onProductOpen={setSelectedProduct}
          favorites={favorites}
          onFavorite={toggleFavorite}
          onAdd={addToCart}
          initialCategory={catalogCategory}
          search={search}
          setSearch={setSearch}
        />
      )}
      {page === "favorites" && (
        <main className="container catalog-page">
          <div className="breadcrumbs">
            <span>Главная</span>
            <ChevronRight size={13} />
            <b>Избранное</b>
          </div>
          <div className="catalog-head">
            <div>
              <div className="eyebrow dark-eyebrow">ВАШ БРЕНД / SAVED</div>
              <h1>
                Избранные <em>товары</em>
              </h1>
              <p>Всё, что вы отложили на потом</p>
            </div>
          </div>
          {favorites.length ? (
            <div className="products-grid catalog-products">
              {products
                .filter((p) => favorites.includes(p.id))
                .map((p) => (
                  <ProductCard
                    key={p.id}
                    product={p}
                    onOpen={setSelectedProduct}
                    isFavorite
                    onFavorite={toggleFavorite}
                    onAdd={addToCart}
                  />
                ))}
            </div>
          ) : (
            <div className="empty-results">
              <Heart size={28} />
              <b>Здесь пока пусто</b>
              <p>Добавляйте товары в избранное, нажимая на сердечко</p>
              <button
                className="btn-primary"
                onClick={() => navigate("catalog")}
              >
                Перейти в каталог <ArrowRight size={16} />
              </button>
            </div>
          )}
        </main>
      )}
      {page === "account" && <AccountPage />}
      <Footer onNavigate={navigate} />
      <SideDrawer
        type={drawer}
        onClose={() => setDrawer(null)}
        cart={cart}
        setCart={setCart}
        favorites={favorites}
        onFavorite={toggleFavorite}
        onProductOpen={setSelectedProduct}
        onNavigate={navigate}
      />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={addToCart}
        isFavorite={
          selectedProduct ? favorites.includes(selectedProduct.id) : false
        }
        onFavorite={toggleFavorite}
      />
      {toast && (
        <div className="toast">
          <CheckCircle2 size={17} />
          {toast}
        </div>
      )}
      <button
        className="floating-help"
        onClick={() =>
          alert("Связь с консультантом будет подключена к backend")
        }
      >
        <Headphones size={20} />
        <span>Помощь</span>
      </button>
    </div>
  );
}
