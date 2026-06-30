import React, { useState } from 'react';

export const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'signature' | 'gourmet' | 'mexican'>('signature');

  return (
    <>
      <style>{`
        .menu-section {
          background-color: var(--color-primary);
          border-top: 2.5px solid var(--color-secondary);
        }

        .menu-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 4rem;
        }

        .menu-tabs {
          display: flex;
          justify-content: center;
          gap: 1.25rem;
          margin-bottom: 4rem;
          flex-wrap: wrap;
        }

        .menu-tab-btn {
          background-color: var(--color-white);
          color: var(--color-secondary);
          border: 2.5px solid var(--color-secondary);
          padding: 0.75rem 1.75rem;
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          border-radius: 50px;
          box-shadow: 3px 3px 0px var(--color-secondary);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          transition: var(--transition-fast);
        }

        .menu-tab-btn:hover {
          transform: translate(-1px, -1px);
          box-shadow: 4px 4px 0px var(--color-secondary);
        }

        .menu-tab-btn.active {
          background-color: var(--color-accent);
          box-shadow: 2px 2px 0px var(--color-secondary);
          transform: translate(1px, 1px);
        }

        .menu-content {
          display: none;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.5rem 2rem;
        }

        .menu-content.active {
          display: grid;
          animation: fadeInUp 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .menu-item-card {
          background-color: var(--color-white);
          border: 2.5px solid var(--color-secondary);
          border-radius: 16px;
          padding: 1.5rem;
          display: flex;
          gap: 1.5rem;
          align-items: center;
          box-shadow: 5px 5px 0px var(--color-secondary);
          transition: var(--transition-smooth);
        }

        .menu-item-card:hover {
          transform: translate(-3px, -3px);
          box-shadow: 8px 8px 0px var(--color-accent);
        }

        .menu-item-img-box {
          width: 100px;
          height: 100px;
          border-radius: 10px;
          border: 2px solid var(--color-secondary);
          overflow: hidden;
          flex-shrink: 0;
        }

        .menu-item-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .menu-item-info {
          flex-grow: 1;
        }

        .menu-item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 0.5rem;
        }

        .menu-item-title {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-secondary);
        }

        .menu-item-price {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 700;
          color: #994106;
        }

        .menu-item-desc {
          font-size: 0.92rem;
          color: var(--color-muted);
          margin-bottom: 0.75rem;
          line-height: 1.45;
        }

        .menu-item-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .menu-tag {
          font-size: 0.72rem;
          padding: 0.2rem 0.65rem;
          border-radius: 50px;
          font-weight: 700;
          letter-spacing: 0.03em;
          text-transform: uppercase;
          border: 1.5px solid var(--color-secondary);
          background-color: var(--color-white);
          box-shadow: 1.5px 1.5px 0px var(--color-secondary);
        }

        .menu-tag-special {
          background-color: #FFF3EB;
          color: #994106;
        }

        .menu-tag-must-try {
          background-color: #F5EBFF;
          color: #3A0C66;
        }

        @media (max-width: 992px) {
          .menu-content {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 480px) {
          .menu-item-card {
            flex-direction: column;
            text-align: center;
            padding: 1.5rem 1.25rem;
          }
          .menu-item-header {
            flex-direction: column;
            align-items: center;
            gap: 0.25rem;
          }
          .menu-item-tags {
            justify-content: center;
          }
        }
      `}</style>

      <section className="section-padding menu-section" id="menu">
        <div className="container">
          <div className="menu-header">
            <h2>
              <span className="heading-highlight">savor the flavors.</span>
            </h2>
            <p style={{ marginTop: '0.5rem' }}>Indulge in our carefully selected menu offerings. From Italian craft coffee beans to gourmet main course platters, every dish is prepared fresh.</p>
          </div>

          {/* Tabs */}
          <div className="menu-tabs">
            <button 
              className={`menu-tab-btn ${activeTab === 'signature' ? 'active' : ''}`} 
              onClick={() => setActiveTab('signature')}
            >
              Signature Brews
            </button>
            <button 
              className={`menu-tab-btn ${activeTab === 'gourmet' ? 'active' : ''}`} 
              onClick={() => setActiveTab('gourmet')}
            >
              Gourmet Bites
            </button>
            <button 
              className={`menu-tab-btn ${activeTab === 'mexican' ? 'active' : ''}`} 
              onClick={() => setActiveTab('mexican')}
            >
              Mexican Spotlight
            </button>
          </div>

          {/* Tab 1: Signature Brews */}
          <div className={`menu-content ${activeTab === 'signature' ? 'active' : ''}`}>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image4.png" alt="Hazelnut Cappuccino" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Hazelnut Cappuccino</span>
                  <span className="menu-item-price">₹280</span>
                </div>
                <p className="menu-item-desc">Freshly ground espresso shot infused with gourmet hazelnut syrup, textured hot milk, and rich micro-foam decoration.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Best Seller</span>
                  <span className="menu-tag menu-tag-must-try">Artisanal</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image5.png" alt="Iced Latte" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Iced Latte</span>
                  <span className="menu-item-price">₹290</span>
                </div>
                <p className="menu-item-desc">Crisp espresso served over ice, layered with smooth chilled milk. Simple, refreshing, and perfectly satisfying.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-must-try">Must Try</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image6.png" alt="Cold Coffee" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Signature Cold Coffee</span>
                  <span className="menu-item-price">₹260</span>
                </div>
                <p className="menu-item-desc">Creamy, classic blended cold coffee. Velvety rich texture and perfect sweet-bitter coffee balance, praised by visitors.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Popular</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image7.png" alt="Hot Chocolate" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Gourmet Hot Chocolate</span>
                  <span className="menu-item-price">₹310</span>
                </div>
                <p className="menu-item-desc">Silky, warm chocolate brew made with premium cocoa block. A cozy and comforting favorite in every review.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-must-try">Cozy Favorite</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab 2: Gourmet Bites */}
          <div className={`menu-content ${activeTab === 'gourmet' ? 'active' : ''}`}>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image8.png" alt="White Sauce Pasta" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Creamy White Alfredo Pasta</span>
                  <span className="menu-item-price">₹380</span>
                </div>
                <p className="menu-item-desc">Tossed penne in rich, velvety Parmesan cream sauce with gourmet herbs. A delicious, highly recommended must-try dish.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Best Seller</span>
                  <span className="menu-tag menu-tag-must-try">Must Try</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image9.png" alt="Veg Bruschetta" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Veg Bruschetta</span>
                  <span className="menu-item-price">₹290</span>
                </div>
                <p className="menu-item-desc">Crisp grilled garlic bread topped with marinated fresh diced tomatoes, basil, extra virgin olive oil, and balsamic glaze.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Light Bite</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image10.png" alt="Paneer Steak" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Paneer Steak Delight</span>
                  <span className="menu-item-price">₹420</span>
                </div>
                <p className="menu-item-desc">Pan-seared marinated paneer blocks served with rich gourmet continental gravy, sautéed garden vegetables, and mash.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-must-try">Chef Special</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image11.png" alt="American Cheese Burger" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">American Cheese Burger</span>
                  <span className="menu-item-price">₹340</span>
                </div>
                <p className="menu-item-desc">Juicy grilled patty layered with melted cheddar cheese, pickles, lettuce, and secret burger spread in soft brioche bun.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Gourmet Burger</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tab 3: Mexican Spotlight */}
          <div className={`menu-content ${activeTab === 'mexican' ? 'active' : ''}`}>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image12.png" alt="Zesty Mexican Platter" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Zesty Mexican Platter</span>
                  <span className="menu-item-price">₹450</span>
                </div>
                <p className="menu-item-desc">Authentic platter featuring spiced Mexican rice, refried beans, crispy quesadillas, sour cream, and homemade pico de gallo.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">New Launch</span>
                  <span className="menu-tag menu-tag-must-try">Must Try</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image13.png" alt="Mexican Tacos" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Gourmet Soft Shell Tacos</span>
                  <span className="menu-item-price">₹320</span>
                </div>
                <p className="menu-item-desc">Three soft corn shells stuffed with roasted vegetables, chipotle drizzle, crisp lettuce, salsa, and fresh crumbled cheese.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Authentic</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image14.png" alt="Spicy Quesadilla" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Toasted Cheese Quesadillas</span>
                  <span className="menu-item-price">₹340</span>
                </div>
                <p className="menu-item-desc">Grilled flour tortilla folded with plenty of melted cheddar, jalapeños, sweet corn, and hot peppers. Served with sour cream.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-must-try">Spicy</span>
                </div>
              </div>
            </div>
            <div className="menu-item-card">
              <div className="menu-item-img-box">
                <img className="menu-item-img" src="/extracted_images/image15.png" alt="Super Berry Smoothie Bowl" />
              </div>
              <div className="menu-item-info">
                <div className="menu-item-header">
                  <span className="menu-item-title">Super Berry Smoothie Bowl</span>
                  <span className="menu-item-price">₹360</span>
                </div>
                <p className="menu-item-desc">Rich antioxidant berry blend smoothie topped with local chia seeds, house-baked granola, sliced bananas, and honey.</p>
                <div className="menu-item-tags">
                  <span className="menu-tag menu-tag-special">Healthy</span>
                </div>
              </div>
            </div>
          </div>
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <a 
              href="https://drive.google.com/file/d/19THX08g8M10IoIYt5-_XUat-_j77WTzd/view?usp=drivesdk" 
              target="_blank" 
              rel="noreferrer" 
              className="btn-tactile btn-tactile-secondary"
            >
              Download Complete Menu PDF
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
