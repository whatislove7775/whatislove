'use client';
import SellerDetails from '@/components/SellerDetails';
import Breadcrumbs from '@/components/Breadcrumbs';

export default function InfoPage() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', flex: 1 }}>
      
      <div style={{ width: '100%', alignSelf: 'flex-start' }}>
        <Breadcrumbs path={[
          { name: 'WH4T!SLOV3', href: '/', icon: '📁' },
          { name: 'ИНФО', icon: '❓' }
        ]} />
      </div>

      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        flex: 1, 
        width: '100%',
        paddingBottom: '5vh' 
      }}>
        {/* Обертка на всю ширину контейнера */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', width: '100%', marginTop: '40px' }}>

          {/* Строка 1: Доставка */}
          <div className="info-grid">
            <div style={{ fontWeight: 800, textAlign: 'right' }}>
              [СРОК ДОСТАВКИ]
            </div>
            <div style={{ fontWeight: 500, lineHeight: '1.4', maxWidth: '450px' }}>
              Доставка осуществляется службами СДЭК, Ozon<br/>
              и Яндекс Доставка — доступные сервисы указаны<br/>
              в карточке каждого товара. Отправка в течение 60 дней
            </div>
          </div>

          {/* Строка 2: Возврат */}
          <div className="info-grid">
            <div style={{ fontWeight: 800, textAlign: 'right' }}>
              [УСЛОВИЯ ВОЗВРАТА]
            </div>
            <div style={{ fontWeight: 500, lineHeight: '1.4', maxWidth: '450px' }}>
              Если с товаром действительно что-то не так и вы<br/>
              предоставите доказательства, мы пойдем вам<br/>
              навстречу
            </div>
          </div>

          <div className="info-grid">
            <div style={{ fontWeight: 800, textAlign: 'right' }}>[КОЛЬЦО &lt;3]</div>
            <div style={{ maxWidth: '450px' }}>
              Выбрать размер и заказать кольцо можно на <a href="https://outlove-ring.com/">outlove-ring.com</a>.
              Условия доставки и возврата кольца указаны <a href="https://outlove-ring.com/info">на сайте кольца</a>.
            </div>
          </div>

          <div className="info-grid">
            <div style={{ fontWeight: 800, textAlign: 'right' }}>[РЕКВИЗИТЫ ИП]</div>
            <SellerDetails />
          </div>

          {/* Строка 3: Контакты */}
          <div className="info-grid">
            <div style={{ fontWeight: 800, textAlign: 'right' }}>
              [КОНТАКТЫ]
            </div>
            <div style={{ fontWeight: 500, lineHeight: '1.4', maxWidth: '450px' }}>
              telegram <a href="https://telegram.me/babydonthurtmovich" target="_blank" rel="noopener noreferrer" style={{ color: '#000', textDecoration: 'underline' }}>t.me/babydonthurtmovich</a>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
}
