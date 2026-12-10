export const sellerEmail = 'babydonthurtmovich@mail.com';

const sellerName = 'ИП Марков Владислав Андреевич';
const inn = '231222682431';
const ogrnip = '326237500561863';

export default function SellerDetails({ compact = false }: { compact?: boolean }) {
  const emailLink = <a href={`mailto:${sellerEmail}`}>{sellerEmail}</a>;

  if (compact) {
    return (
      <address className="seller-details footer-seller-card">
        <strong>{sellerName}</strong>
        <dl>
          <dt>ОГРНИП</dt><dd>{ogrnip}</dd>
          <dt>ИНН</dt><dd>{inn}</dd>
          <dt>Почта</dt><dd>{emailLink}</dd>
        </dl>
      </address>
    );
  }

  return (
    <address className="seller-details">
      <strong>{sellerName}</strong><br />
      ИНН&nbsp;{inn} · ОГРНИП&nbsp;{ogrnip}<br />
      Дата регистрации — 7 декабря 2026 года.<br />
      Регистрирующий орган — Межрайонная инспекция Федеральной налоговой службы №&nbsp;16 по Краснодарскому краю.<br />
      Фактический адрес — Москва, ул. Молодогвардейская, д.&nbsp;31, к.&nbsp;1.<br />
      {emailLink}
      {' · '}
      <a href="tel:+79615020777">+7&nbsp;961&nbsp;502-07-77</a>
    </address>
  );
}
