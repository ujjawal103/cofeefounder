import { useEffect, useMemo, useRef } from "react";
import { Plus } from "lucide-react";

import tacoImg from "../../assets/FOOD/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA3L2hpcHBvdW5pY29ybl9waG90b19vZl9kaXNzZWN0ZWRfZmxvYXRpbmdfdGFjb19zZXBhcmF0ZV9sYXllcl9vZl84M2Q0ODAwNC03MDc0LTRlZjItYjYyOC1jZTU3ODhiYzQxOGEucG5n.jpg";
import eggImg from "../../assets/FOOD/egg.jpg";
import steakImg from "../../assets/FOOD/grilled-steak-with-lemon-tomatoes-arugula_632498-26088.avif";
import burgerImg from "../../assets/FOOD/hamburger-food-generative-ai-free-png.webp";
import greensBowlImg from "../../assets/FOOD/images (1).jpg";
import harvestBowlImg from "../../assets/FOOD/images.jpg";

/**
 * Full Vedachal Menu Catalogue — 24 unique dishes (3 rows × 8 items).
 * Reuses local FOOD assets for now; swap individual image imports later.
 * Intentionally omits pricing for editorial presentation.
 */
export const ALL_MENU_DISHES = [
  // Row 1 (8 items)
  {
    id: "vd-01",
    title: "Charred Herb Ribeye",
    description:
      "Dry-aged ribeye seared over open embers with wild arugula, blistered cherry tomatoes, and charred lemon.",
    image: steakImg,
    category: "Fire & Grill",
    notes: "Rosemary butter · Sea salt flakes · Blistered tomato",
    served: "Hot · Cast Iron",
    tone: "#b68a36",
  },
  {
    id: "vd-02",
    title: "Truffle Brioche Burger",
    description:
      "Toasted sesame brioche layered with seared heritage patty, aged cheddar, crisp greens, and house relish.",
    image: burgerImg,
    category: "Artisan Handhelds",
    notes: "Aged cheddar · Caramelized onion · Black pepper aioli",
    served: "Hot · Board",
    tone: "#c7853b",
  },
  {
    id: "vd-03",
    title: "Spiced Claypot Shakshuka",
    description:
      "Slow-simmered roasted pepper and tomato ragout crowned with a sunny farm egg and fresh coriander.",
    image: eggImg,
    category: "Claypot Bowls",
    notes: "Smoked paprika · Roasted garlic · Herb oil",
    served: "Hot · Earthenware",
    tone: "#c25b3f",
  },
  {
    id: "vd-04",
    title: "Charred Paneer Harvest",
    description:
      "Tandoor-kissed paneer cubes tossed with edamame, sweet corn, pickled red cabbage, and soft-boiled egg.",
    image: harvestBowlImg,
    category: "Harvest Bowls",
    notes: "Toasted sesame · Pickled slaw · Herb dressing",
    served: "Warm · Ceramic Bowl",
    tone: "#6b8b5b",
  },
  {
    id: "vd-05",
    title: "Garden Kale & Radish",
    description:
      "Crisp baby kale, watermelon radish, spiralized cucumber, and poached farm egg in sesame vinaigrette.",
    image: greensBowlImg,
    category: "Garden & Greens",
    notes: "Yuzu sesame · Crisp cucumber · Micro herbs",
    served: "Chilled · Stoneware",
    tone: "#4f8368",
  },
  {
    id: "vd-06",
    title: "Smoked Chipotle Taco",
    description:
      "Warm stone-ground corn tortilla stacked with charred vegetables, aged cheese, and bright herb crema.",
    image: tacoImg,
    category: "Small Plates",
    notes: "Charred corn · Fresh cilantro · Lime crema",
    served: "Warm · Plated",
    tone: "#c98b32",
  },
  {
    id: "vd-07",
    title: "Peppercorn Sirloin",
    description:
      "Cracked black pepper crusted sirloin rested in herb jus with blistered vine tomatoes and lemon.",
    image: steakImg,
    category: "Fire & Grill",
    notes: "Tellicherry pepper · Thyme jus · Wild rocket",
    served: "Hot · Slate",
    tone: "#a87932",
  },
  {
    id: "vd-08",
    title: "Smoked Cheddar Melt",
    description:
      "Double-seared smash patty on golden brioche with smoked cheddar, crisp lettuce, and pickled mustard.",
    image: burgerImg,
    category: "Artisan Handhelds",
    notes: "Smoked cheddar · House pickles · Brioche",
    served: "Hot · Board",
    tone: "#b97336",
  },

  // Row 2 (8 items)
  {
    id: "vd-09",
    title: "Saffron Egg Skillet",
    description:
      "Velvety saffron-spiced tomato reduction baked in clay with a soft yolk and toasted cumin crumbs.",
    image: eggImg,
    category: "Claypot Bowls",
    notes: "Kashmiri saffron · Roasted cumin · Coriander",
    served: "Hot · Claypot",
    tone: "#cc6c3e",
  },
  {
    id: "vd-10",
    title: "Miso Glazed Grain Bowl",
    description:
      "Warm ancient grains with roasted cottage cheese, charred sweet corn, edamame, and sesame dressing.",
    image: harvestBowlImg,
    category: "Harvest Bowls",
    notes: "White miso · Charred corn · Crispy shallots",
    served: "Warm · Ceramic Bowl",
    tone: "#7c8b4e",
  },
  {
    id: "vd-11",
    title: "Sesame Crunch Salad",
    description:
      "Ribboned cucumber, heirloom radish, baby greens, and soft egg finished with roasted nori flakes.",
    image: greensBowlImg,
    category: "Garden & Greens",
    notes: "Toasted nori · Ginger soy · Crisp greens",
    served: "Chilled · Stoneware",
    tone: "#52876d",
  },
  {
    id: "vd-12",
    title: "Fire-Roasted Corn Taco",
    description:
      "Crisp heirloom tortilla filled with spiced roasted squash, heirloom tomato salsa, and avocado cream.",
    image: tacoImg,
    category: "Small Plates",
    notes: "Heirloom salsa · Avocado crema · Fresh lime",
    served: "Warm · Plated",
    tone: "#c79438",
  },
  {
    id: "vd-13",
    title: "Garlic Butter Tenderloin",
    description:
      "Pan-basted tenderloin medallions finished with roasted garlic butter, arugula, and grilled citrus.",
    image: steakImg,
    category: "Fire & Grill",
    notes: "Confit garlic · Brown butter · Sea salt",
    served: "Hot · Cast Iron",
    tone: "#9e7330",
  },
  {
    id: "vd-14",
    title: "Caramelized Onion Burger",
    description:
      "Slow-braised sweet onions, melted gruyere, and peppery greens tucked inside a warm sesame bun.",
    image: burgerImg,
    category: "Artisan Handhelds",
    notes: "Gruyere · Balsamic onion · Dijon glaze",
    served: "Hot · Board",
    tone: "#b67e3c",
  },
  {
    id: "vd-15",
    title: "Malabar Pepper Skillet",
    description:
      "Aromatic black pepper and roasted shallot gravy bubbling in stoneware with a golden farm egg.",
    image: eggImg,
    category: "Claypot Bowls",
    notes: "Malabar pepper · Curry leaf · Shallot",
    served: "Hot · Stoneware",
    tone: "#b8553b",
  },
  {
    id: "vd-16",
    title: "Tandoori Bowl & Slaw",
    description:
      "Smoky tandoori-marinated paneer over spiced quinoa, pickled cabbage, edamame, and herb emulsion.",
    image: harvestBowlImg,
    category: "Harvest Bowls",
    notes: "Smoked paprika · Mint emulsion · Pickled slaw",
    served: "Warm · Ceramic Bowl",
    tone: "#74864f",
  },

  // Row 3 (8 items)
  {
    id: "vd-17",
    title: "Citrus Herb Greens",
    description:
      "Tossed baby kale, shaved fennel, watermelon radish, and soft egg drizzled with blood orange oil.",
    image: greensBowlImg,
    category: "Garden & Greens",
    notes: "Blood orange · Shaved fennel · Cracked pepper",
    served: "Chilled · Stoneware",
    tone: "#4a7f67",
  },
  {
    id: "vd-18",
    title: "Crispy Baja Fold",
    description:
      "Crisp-edged tortilla layered with spiced crumbles, vine-ripened tomatoes, shredded greens, and crema.",
    image: tacoImg,
    category: "Small Plates",
    notes: "Pickled chili · Vine tomato · Coriander",
    served: "Warm · Plated",
    tone: "#be8634",
  },
  {
    id: "vd-19",
    title: "Chimichurri Flank Cut",
    description:
      "Char-grilled flank sliced thin and dressed with vibrant parsley chimichurri and blistered tomatoes.",
    image: steakImg,
    category: "Fire & Grill",
    notes: "Parsley chimichurri · Red chili · Charred lemon",
    served: "Hot · Slate",
    tone: "#8f7a38",
  },
  {
    id: "vd-20",
    title: "Gold Leaf Brioche Stack",
    description:
      "Signature house patty with aged farmhouse cheese, crisp heirloom tomato, and toasted sesame crown.",
    image: burgerImg,
    category: "Artisan Handhelds",
    notes: "Farmhouse cheddar · Heirloom tomato · Herb mayo",
    served: "Hot · Board",
    tone: "#c28736",
  },
  {
    id: "vd-21",
    title: "Harissa Baked Egg",
    description:
      "House-roasted rose harissa and crushed tomato base baked until bubbling with fresh herbs.",
    image: eggImg,
    category: "Claypot Bowls",
    notes: "Rose harissa · Preserved lemon · Parsley",
    served: "Hot · Claypot",
    tone: "#c45a41",
  },
  {
    id: "vd-22",
    title: "Roasted Sesame Medley",
    description:
      "Warm bowl of charred corn, edamame, crispy tofu, pickled cabbage, and toasted white sesame.",
    image: harvestBowlImg,
    category: "Harvest Bowls",
    notes: "Toasted sesame · Ginger glaze · Crisp greens",
    served: "Warm · Ceramic Bowl",
    tone: "#6f8756",
  },
  {
    id: "vd-23",
    title: "Emerald Crisp Bowl",
    description:
      "Delicate greens, pickled watermelon radish, cucumber ribbons, and soft-yolk egg with herb dressing.",
    image: greensBowlImg,
    category: "Garden & Greens",
    notes: "Tarragon oil · Radish · Sea salt",
    served: "Chilled · Stoneware",
    tone: "#518668",
  },
  {
    id: "vd-24",
    title: "Artisan Herb Taco",
    description:
      "Warm handmade tortilla folded around spiced roasted fillings, crisp lettuce, and silky garlic crema.",
    image: tacoImg,
    category: "Small Plates",
    notes: "Roasted garlic · Fresh cilantro · Cracked pepper",
    served: "Warm · Plated",
    tone: "#c68e35",
  },
];

function chunkItems(list, size = 8) {
  const rows = [];
  for (let i = 0; i < list.length; i += size) {
    rows.push(list.slice(i, i + size));
  }
  return rows;
}

function getCardImageClass(image) {
  if (image === burgerImg) {
    return "h-full w-full select-none object-contain p-3 drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)] transition-transform duration-500 group-hover:scale-[1.06]";
  }
  if (image === tacoImg) {
    return "h-full w-full scale-[1.2] select-none object-cover object-center transition-transform duration-500 group-hover:scale-[1.27]";
  }
  return "h-full w-full scale-[1.15] select-none object-cover object-center transition-transform duration-500 group-hover:scale-[1.22]";
}

function DishCard({ item, onSelect, onHoverChange, cardRef }) {
  return (
    <article
      ref={cardRef}
      onClick={() => onSelect?.(item)}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      style={{ "--card-tone": item.tone }}
      className="group relative flex h-[370px] shrink-0 basis-[74%] cursor-pointer flex-col justify-between overflow-hidden rounded-[1.35rem] border border-[var(--color-border)] bg-[color-mix(in_srgb,var(--card-tone,var(--color-primary))_var(--color-card-tint-mix),var(--color-surface-elevated))] p-5 select-none will-change-transform [transition:border-color_0.28s_ease,box-shadow_0.28s_ease,background-color_var(--transition-theme)] hover:border-[var(--color-primary-border)] hover:[box-shadow:0_26px_50px_-26px_var(--color-shadow-strong)] sm:h-[395px] sm:basis-[calc((100%-2rem)/3)] lg:h-[410px] lg:basis-[calc((100%-5rem)/5)]"
    >
      {/* Top: Category label + Editorial Title */}
      <div className="relative z-10 text-center">
        <span className="mb-1.5 block text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
          {item.category}
        </span>
        <h3 className="m-0 line-clamp-2 font-serif text-[1.35rem] font-normal uppercase leading-[1.08] tracking-[0.02em] text-[var(--color-text-strong)] sm:text-[1.42rem]">
          {item.title}
        </h3>
      </div>

      {/* Center: Circular Dish Showcase */}
      <div className="relative my-3 flex flex-1 items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 rounded-full opacity-45 blur-xl transition-opacity duration-300 group-hover:opacity-75"
          style={{
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--card-tone, var(--color-primary)) 32%, transparent) 0%, transparent 72%)",
          }}
        />
        <div className="relative h-[156px] w-[156px] overflow-hidden rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] [box-shadow:0_16px_34px_-18px_var(--color-shadow-strong)] sm:h-[164px] sm:w-[164px]">
          <img
            src={item.image}
            alt={item.title}
            draggable={false}
            loading="lazy"
            className={getCardImageClass(item.image)}
          />
        </div>
      </div>

      {/* Bottom: Short Description + Plus Action */}
      <div className="relative z-10 flex items-end justify-between gap-3 border-t border-[var(--color-border-subtle)] pt-3">
        <p className="m-0 line-clamp-2 text-[0.76rem] leading-[1.45] text-[var(--color-text-secondary)]">
          {item.description}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect?.(item);
          }}
          aria-label={`View ${item.title}`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[var(--color-text-strong)] [transition:border-color_0.25s_ease,background-color_0.25s_ease,color_0.25s_ease,transform_0.2s_ease] group-hover:scale-105 group-hover:border-[var(--color-primary)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-primary-contrast)]"
        >
          <Plus size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

function CurvedAutoRow({ rowItems, rowIndex, onSelect }) {
  const scrollRef = useRef(null);
  const cardRefs = useRef([]);
  const pausedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    moved: false,
  });

  const shouldLoop = rowItems.length >= 5;
  const displayItems = useMemo(
    () => (shouldLoop ? [...rowItems, ...rowItems, ...rowItems] : rowItems),
    [rowItems, shouldLoop]
  );

  // Odd rows (1, 3, ...) move Right -> Left (+1); Even rows (2, 4, ...) move Left -> Right (-1)
  const isOddRow = (rowIndex + 1) % 2 === 1;
  const direction = isOddRow ? 1 : -1;
  const speedPxPerSec = isOddRow ? 46 : 42;

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollPos = 0;

    // Position in middle copy for seamless bidirectional infinite loop
    const initCenter = () => {
      if (!shouldLoop) return;
      const singleSetWidth = container.scrollWidth / 3;
      if (singleSetWidth > 0) {
        scrollPos = singleSetWidth;
        container.scrollLeft = scrollPos;
      }
    };
    initCenter();

    const applyCenterCurve = () => {
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const halfWidth = Math.max(rect.width / 2, 1);
      const isMobile = rect.width < 640;

      cardRefs.current.forEach((el) => {
        if (!el) return;
        const cardRect = el.getBoundingClientRect();
        const cardCenter = cardRect.left + cardRect.width / 2;
        const norm = (cardCenter - centerX) / halfWidth;
        const clamped = Math.max(-1.35, Math.min(1.35, norm));
        const abs = Math.abs(clamped);

        // Gentle convex arch: center card rises cleanly, edges curve softly down
        const yOffset = Math.pow(abs, 1.7) * (isMobile ? 12 : 24);
        const scale = (isMobile ? 1.01 : 1.035) - abs * (isMobile ? 0.035 : 0.048);
        const rot = clamped * (isMobile ? 1.1 : 1.75);

        el.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
      });
    };

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (shouldLoop) {
        const singleSetWidth = container.scrollWidth / 3;

        if (dragRef.current.active) {
          scrollPos = container.scrollLeft;
        } else if (!pausedRef.current) {
          // Sync if user manually scrolled via trackpad or touch swipe
          if (Math.abs(container.scrollLeft - scrollPos) > 3) {
            scrollPos = container.scrollLeft;
          }
          scrollPos += direction * speedPxPerSec * dt;

          if (singleSetWidth > 0) {
            if (scrollPos >= singleSetWidth * 2) {
              scrollPos -= singleSetWidth;
            } else if (scrollPos <= singleSetWidth * 0.15) {
              scrollPos += singleSetWidth;
            }
          }
          container.scrollLeft = scrollPos;
        } else {
          scrollPos = container.scrollLeft;
        }
      }

      applyCenterCurve();
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener("resize", initCenter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", initCenter);
    };
  }, [direction, displayItems.length, shouldLoop, speedPxPerSec]);

  const onPointerDown = (e) => {
    const container = scrollRef.current;
    if (!container) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: container.scrollLeft,
      moved: false,
    };
    pausedRef.current = true;
  };

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    const container = scrollRef.current;
    if (!container) return;
    const delta = e.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 6) {
      dragRef.current.moved = true;
    }
    container.scrollLeft = dragRef.current.startScroll - delta;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
    pausedRef.current = false;
  };

  const handleCardSelect = (item) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    onSelect?.(item);
  };

  return (
    <div className="relative w-full">
      <div
        ref={scrollRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`flex gap-4 overflow-x-auto px-4 pb-10 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-6 lg:gap-5 lg:px-8 ${
          shouldLoop ? "justify-start" : "justify-start sm:justify-center"
        } cursor-grab active:cursor-grabbing`}
      >
        {displayItems.map((item, idx) => (
          <DishCard
            key={`${item.id}-${idx}`}
            item={item}
            onSelect={handleCardSelect}
            onHoverChange={(isHovering) => {
              pausedRef.current = isHovering;
            }}
            cardRef={(el) => {
              cardRefs.current[idx] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default function AllMenuRows({ items, onSelect }) {
  const rows = useMemo(() => chunkItems(items, 8), [items]);

  if (!items.length) {
    return (
      <div className="py-16 text-center">
        <p className="m-0 text-[0.82rem] uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
          No dishes match your selection.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 sm:gap-10">
      {rows.map((rowItems, rowIndex) => (
        <CurvedAutoRow
          key={`menu-row-${rowIndex}-${rowItems[0]?.id ?? rowIndex}`}
          rowItems={rowItems}
          rowIndex={rowIndex}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
