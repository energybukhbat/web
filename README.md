# energybukhbat.mn

Энержи Бөх Бат ХХК-ийн веб. GitHub Pages дээр Jekyll-ээр ажиллана.

## Агуулга засах (код мэдэх шаардлагагүй)

1. <https://www.energybukhbat.mn/admin/> эсвэл <https://app.pagescms.org> руу орж, урилга ирсэн имэйлээрээ нэвтэрнэ.
2. Зүүн талын цэснээс засах зүйлээ сонгоно.
3. Талбаруудыг засаад **Save** дарна. Сайт хэдэн минутын дараа шинэчлэгдэнэ.

| Юуг засах вэ | Цэс |
| --- | --- |
| Мэдээ нэмэх | Мэдээ |
| Үйлчилгээний бичвэр, зураг | Үйлчилгээ |
| Шинээр хийсэн ажил нэмэх | Гүйцэтгэсэн ажлууд |
| Ажилтан нэмэх, хасах | Хамт олон |
| Утас, имэйл, хаяг, ажиллах цаг | Холбоо барих мэдээлэл |
| Тусгай зөвшөөрөл, PDF | Гэрчилгээ, зөвшөөрөл |
| Машин, багаж | Багаж хэрэгсэл |
| Нүүр хуудасны гарчиг, зураг, тоо баримт | Хуудсууд → Нүүр хуудас |

Алдаа гаргавал айх хэрэггүй: өөрчлөлт бүр GitHub-ийн түүхэнд хадгалагддаг тул буцааж болно.

## Нэг удаагийн тохиргоо (репозиторын эзэн)

1. <https://app.pagescms.org> руу GitHub эрхээрээ нэвтэрнэ.
2. `energybukhbat` дээр Pages CMS-ийн GitHub App-ийг суулгаж, зөвхөн `web` репозиторт эрх өгнө.
3. `web`-ийг нээгээд **Collaborators → Invite collaborator** хэсгээс засварлах хүний имэйлийг нэмнэ. Тэр хүнд GitHub бүртгэл хэрэггүй.

## Хөгжүүлэгчид

- Агуулга: `_data/`, `_news/`, `_services/`, `_team/`, үндсэн `*.md` файлууд
- Загвар: `_layouts/`, `_includes/`, `assets/css/style.css`
- Зураг хурдасгах: `sh bin/images.sh` (шинэ зургийн жижиг хувилбаруудыг `assets/img/`-д бэлдэнэ; ажиллуулаагүй үед weserv.nl-ээр дамжиж багасна)
- Редакторын маягт: `.pages.yml`
- Өөрийн компьютер дээр ажиллуулах: `bundle install && bundle exec jekyll serve`

### Аюулгүй байдлын header

GitHub Pages өөрөө header тохируулах боломжгүй тул эдгээрийг Cloudflare дээр тохируулсан: `energybukhbat.mn` → **Rules** → **Security headers** (Response Header Transform Rule). Репозитор дотор хадгалагдахгүй.

| Header | Утга |
| --- | --- |
| `Content-Security-Policy` | `default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' https://images.weserv.nl; font-src 'self'; connect-src 'self'; frame-src https://www.google.com; base-uri 'none'; form-action 'none'; frame-ancestors 'none'` |
| `Strict-Transport-Security` | `max-age=31536000` |
| `X-Content-Type-Options` | `nosniff` |
| `X-Frame-Options` | `DENY` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Cross-Origin-Opener-Policy` | `same-origin` |

- Гаднын үйлчилгээ (YouTube, чат, Google Analytics г.м.) нэмбэл хаягийг нь `Content-Security-Policy`-д нэмэхгүй бол хөтөч блоклоно.
- HTML дотор шууд бичсэн `<script>`, `<style>`, `style="..."` мөн ажиллахгүй. Тиймээс `google_analytics_id`-г идэвхжүүлэхээс өмнө `_includes/google-analytics.html`-ийн кодыг тусдаа файл болгоно.
- Шалгах: <https://developer.mozilla.org/en-US/observatory/analyze?host=www.energybukhbat.mn>
