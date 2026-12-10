export const sellerEmail = 'babydonthurtmovich@mail.com';

export default function SellerDetails() {
  return (
    <address className="seller-details">
      <strong>ИП Марков Владислав Андреевич</strong><br />
      ИНН&nbsp;231222682431 · ОГРНИП&nbsp;326237500561863<br />
      Дата регистрации — 7 декабря 2026 года.<br />
      Регистрирующий орган — Межрайонная инспекция Федеральной налоговой службы №&nbsp;16 по Краснодарскому краю.<br />
      Фактический адрес — Москва, ул. Молодогвардейская, д.&nbsp;31, к.&nbsp;1.<br />
      <a href={`mailto:${sellerEmail}`}>{sellerEmail}</a>
      {' · '}
      <a href="tel:+79615020777">+7&nbsp;961&nbsp;502-07-77</a>
    </address>
  );
}
