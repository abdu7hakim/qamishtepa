import foodPlaceholder from '../assets/food-placeholder.svg'

function EyeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z"
      />
      <circle cx="12" cy="12" r="2.5" />
    </svg>
  )
}

function FoodCard({ food, onView }) {
  return (
    <article className="overflow-hidden rounded-md border border-[#f1e7e1] bg-white shadow-[0_3px_12px_rgba(80,48,32,0.045)]">
      <div className="relative aspect-[1.42/1] overflow-hidden bg-[#efe5dd]">
        <img
          alt={food.name}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.04]"
          loading="lazy"
          src={food.image_url || foodPlaceholder}
        />
        <span
          className="absolute left-2 top-2 rounded-full bg-[#285d4f] px-2 py-1 text-[9px] font-semibold leading-none text-white"
        >
          {food.category}
        </span>
      </div>
      <div className="p-3">
        <h3 className="truncate font-display text-[15px] leading-5 text-[#29201c]">
          {food.name}
        </h3>
        <p className="mt-1 line-clamp-2 min-h-8 text-[10px] leading-4 text-[#82736c]">
          {food.description}
        </p>
        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-[12px] font-semibold text-[#a83216]">
            {Number(food.price).toLocaleString('uz-UZ')} UZS
          </span>
          <button
            aria-label={`${food.name} haqida batafsil`}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#f7eee9] text-[#58443b] transition hover:bg-[#edddd4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a83216]"
            onClick={() => onView(food)}
            type="button"
          >
            <EyeIcon />
          </button>
        </div>
      </div>
    </article>
  )
}

export default FoodCard
