import { Star } from "lucide-react";

function RatingStars({ count = 5 }) {
  const safeCount = Math.max(1, Math.min(5, Number(count) || 5));
  return (
    <div className="flex items-center gap-1 text-accent" aria-hidden="true">
      {Array.from({ length: safeCount }).map((_, index) => (
        <Star key={index} className="w-4 h-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

function SourceBadge({ source }) {
  const label =
    source === "facebook"
      ? "Facebook"
      : source === "google"
        ? "Google"
        : "Overená recenzia";

  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border border-light-border bg-light-surface-muted text-light-on-surface">
      {label}
    </span>
  );
}

export default function ReviewsSection({ reviews = [], handovers = [] }) {
  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + (Number(r.rating) || 5), 0) /
          reviews.length
        ).toFixed(1)
      : null;

  return (
    <section id="recenzie" className="bg-light-surface-muted py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-12">
        {/* Recenzie */}
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-1 max-w-xl">
              <h2 className="font-headline text-[28px] leading-[34px] md:text-[36px] md:leading-[44px] font-bold text-light-on-surface text-balance">
                Skúsenosti našich zákazníkov
              </h2>
              <p className="font-body text-[15px] text-light-on-surface-muted text-pretty">
                Dlhodobá spokojnosť a odporúčania klientov sú pre nás najlepším
                meradlom kvality.
              </p>
            </div>

            {avgRating && (
              <div className="inline-flex items-center gap-4 bg-light-surface border border-light-border rounded-xl px-6 py-4 self-start md:self-auto">
                <RatingStars count={5} />
                <div className="flex flex-col">
                  <span className="font-headline text-base font-bold text-light-on-surface tabular-nums">
                    {avgRating} / 5
                  </span>
                  <span className="text-xs text-light-on-surface-muted">
                    {reviews.length} overených recenzií
                  </span>
                </div>
              </div>
            )}
          </div>

          {reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {reviews.map((review) => {
                const metaParts = [review.city, review.vehicleLabel].filter(
                  Boolean,
                );
                return (
                  <article
                    key={review._id}
                    className="bg-light-surface border border-light-border rounded-xl p-6 flex flex-col justify-between gap-4 h-full"
                  >
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-2">
                        <div
                          aria-label={`Hodnotenie ${review.rating || 5} z 5`}
                        >
                          <RatingStars count={review.rating || 5} />
                        </div>
                        <SourceBadge source={review.source} />
                      </div>
                      <p className="font-body text-[15px] leading-relaxed text-light-on-surface">
                        „{review.quote}“
                      </p>
                    </div>

                    <header className="pt-4 border-t border-light-border flex flex-col gap-0.5">
                      <h3 className="font-headline text-base font-semibold text-light-on-surface">
                        {review.author}
                      </h3>
                      {metaParts.length > 0 && (
                        <p className="text-[13px] text-light-on-surface-muted">
                          {metaParts.join(" · ")}
                        </p>
                      )}
                    </header>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="text-sm text-light-on-surface-muted">
              Zatiaľ nie sú publikované žiadne recenzie.
            </p>
          )}
        </div>

        {/* Samostatná galéria odovzdaní */}
        {handovers.length > 0 && (
          <div
            id="odovzdania"
            className="flex flex-col gap-6 pt-4 border-t border-light-border"
          >
            <div className="flex flex-col gap-1 max-w-xl">
              <h3 className="font-headline text-2xl font-bold text-light-on-surface">
                Galéria odovzdaní vozidiel
              </h3>
              <p className="text-sm text-light-on-surface-muted">
                Samostatný prehľad odovzdaných áut zo Sanity.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
              {handovers.map((item) => (
                <figure
                  key={item._id}
                  className="bg-light-surface border border-light-border rounded-xl overflow-hidden flex flex-col"
                >
                  {item.imageUrl && (
                    <div className="w-full aspect-[3/4] bg-light-surface-muted overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.description || "Odovzdanie vozidla"}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  )}
                  <figcaption className="p-4 flex-1 text-[13px] leading-relaxed text-light-on-surface-muted text-pretty">
                    {item.description}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
