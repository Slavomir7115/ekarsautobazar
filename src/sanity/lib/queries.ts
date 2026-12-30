export const VEHICLES_QUERY = `*[_type == "vehicle" && defined(slug.current)] | order(_createdAt desc) {
  _id,
  title,
  "slug": slug.current,
  brand,
  subtitle,
  status,
  badges,
  statusVariant,
  vatDeductible,
  price,
  year,
  yearLabel,
  mileage,
  power,
  fuel,
  fuelLabel,
  transmission,
  transmissionLabel,
  drivetrain,
  bodyType,
  "coverImage": coalesce(
    mainImage{
      "src": asset->url,
      "url": asset->url,
      "alt": coalesce(alt, ^.title)
    },
    gallery[defined(asset)][0]{
      "src": asset->url,
      "url": asset->url,
      "alt": ^.title
    },
    images[defined(asset)][0]{
      "src": asset->url,
      "url": asset->url,
      "alt": coalesce(alt, ^.title)
    }
  )
}`;

export const VEHICLE_BY_SLUG_QUERY = `*[_type == "vehicle" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  brand,
  subtitle,
  status,
  badges,
  statusVariant,
  vatDeductible,
  price,
  year,
  yearLabel,
  mileage,
  power,
  fuel,
  fuelLabel,
  transmission,
  transmissionLabel,
  engine,
  drivetrain,
  consumption,
  bodyType,
  color,
  seatsDoors,
  stkUntil,
  vin,
  vinNote,
  origin,
  serviceHistory,
  paintNote,
  serviceNote,
  equipment,
  videoUrl,
  "videoFileUrl": videoFile.asset->url,
  "images": select(
    defined(mainImage.asset) || count(gallery[defined(asset)]) > 0 => array::compact([
      select(
        defined(mainImage.asset) => {
          "_key": "main",
          "alt": coalesce(mainImage.alt, ^.title),
          "src": mainImage.asset->url
        }
      ),
      ...gallery[defined(asset)]{
        _key,
        "alt": ^.title,
        "src": asset->url
      }
    ]),
    images[defined(asset)]{
      _key,
      "alt": coalesce(alt, ^.title),
      "src": asset->url
    }
  ),
  "related": *[_type == "vehicle" && slug.current != $slug && defined(slug.current)] | order(_createdAt desc)[0...3]{
    _id,
    title,
    "slug": slug.current,
    year,
    mileage,
    power,
    fuel,
    price,
    "coverSrc": coalesce(
      mainImage.asset->url,
      gallery[defined(asset)][0].asset->url,
      images[defined(asset)][0].asset->url
    )
  }
}`;
