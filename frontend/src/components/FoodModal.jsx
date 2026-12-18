function FoodModal({ isOpen, onClose, food }) {
  if (!isOpen || !food) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/50 p-4 sm:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        aria-labelledby="food-modal-title"
        aria-modal="true"
        className="relative my-auto grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
      >
        <div className="min-h-[220px] bg-[#efe5dd] md:min-h-[500px]">
          <img
            alt={food.name}
            className="h-full min-h-[220px] max-h-[360px] w-full object-cover md:max-h-none md:min-h-[500px]"
            src={food.image}
          />
        </div>

        <div className="relative flex flex-col p-5 sm:p-8">
          <button
            aria-label="Yopish"
            className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full bg-[#f7f3ed] text-xl leading-none text-[#5f574f] transition hover:bg-[#eee7de] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A32]"
            onClick={onClose}
            type="button"
          >
            ×
          </button>

          <span className="mr-10 inline-flex w-fit rounded-full bg-[#eaf0eb] px-3 py-1 text-xs font-medium text-[#1E3A2F]">
            {food.tag}
          </span>
          <h2
            className="mt-4 pr-8 font-display text-2xl leading-tight text-[#2C2825] sm:text-3xl"
            id="food-modal-title"
          >
            {food.name}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#6d665e]">
            {food.description}
          </p>

          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#1E3A2F]">
              Tarkibi
            </h3>
            <ul className="mt-2 flex flex-wrap gap-2">
              {food.ingredients.map((ingredient) => (
                <li
                  className="rounded-full bg-[#F9F6F0] px-3 py-1.5 text-xs text-[#5f574f]"
                  key={ingredient}
                >
                  {ingredient}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-auto pt-6">
            <p className="text-lg font-semibold text-[#C85A32]">
              {food.price.toLocaleString('uz-UZ')} UZS
            </p>
            <button
              className="mt-4 w-full rounded-lg bg-[#C85A32] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#ad4825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C85A32]"
              type="button"
            >
              Ofitsiantni chaqirish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodModal
