/**
 * Bộ sơ đồ khoa học SVG trực quan dành cho 12 bài Chương VII (KHTN 7 KNTT).
 * Đảm bảo độ nét vector hoàn hảo cả trên thẻ xem trước lẫn khi phóng to trong Lightbox.
 */

export function Chapter7Diagram({ diagramKey, className = 'w-full h-auto' }) {
  switch (diagramKey) {
    case 'metabolism-overview':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Sơ đồ trao đổi chất và chuyển hóa năng lượng">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Left: Environment inputs */}
          <rect x="36" y="88" width="170" height="204" rx="16" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <text x="121" y="122" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">MÔI TRƯỜNG VÀO</text>
          <text x="121" y="160" textAnchor="middle" fill="#0F172A" fontSize="15">• Nước (H₂O)</text>
          <text x="121" y="192" textAnchor="middle" fill="#0F172A" fontSize="15">• Oxygen (O₂)</text>
          <text x="121" y="224" textAnchor="middle" fill="#0F172A" fontSize="15">• Chất dinh dưỡng</text>
          <text x="121" y="256" textAnchor="middle" fill="#D97706" fontSize="15" fontWeight="600">• Quang / Hóa năng</text>

          {/* Center: Living Organism */}
          <circle cx="360" cy="190" r="96" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
          <circle cx="360" cy="190" r="76" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="360" y="176" textAnchor="middle" fill="#0C4A6E" fontSize="18" fontWeight="700">CƠ THỂ</text>
          <text x="360" y="200" textAnchor="middle" fill="#0C4A6E" fontSize="18" fontWeight="700">SINH VẬT</text>
          <text x="360" y="226" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="600">Tổng hợp &amp; Phân giải</text>

          {/* Right: Environment outputs */}
          <rect x="514" y="88" width="170" height="204" rx="16" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
          <text x="599" y="122" textAnchor="middle" fill="#C2410C" fontSize="16" fontWeight="700">THẢI RA NGOÀI</text>
          <text x="599" y="160" textAnchor="middle" fill="#0F172A" fontSize="15">• Khí CO₂</text>
          <text x="599" y="192" textAnchor="middle" fill="#0F172A" fontSize="15">• Hơi nước, mồ hôi</text>
          <text x="599" y="224" textAnchor="middle" fill="#0F172A" fontSize="15">• Chất thải cặn bã</text>
          <text x="599" y="256" textAnchor="middle" fill="#EA580C" fontSize="15" fontWeight="600">• Nhiệt năng tỏa ra</text>

          {/* Arrows */}
          <path d="M214 190H254" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <polygon points="252,182 266,190 252,198" fill="#0284C7" />
          <path d="M460 190H500" stroke="#EA580C" strokeWidth="4" strokeLinecap="round" />
          <polygon points="498,182 512,190 498,198" fill="#EA580C" />

          <text x="360" y="346" textAnchor="middle" fill="#334155" fontSize="15" fontWeight="600">
            Trao đổi chất và chuyển hóa năng lượng luôn diễn ra đồng thời
          </text>
        </svg>
      );

    case 'photosynthesis-leaf':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Cấu tạo lá cây, lục lạp và quá trình quang hợp">
          <rect width="720" height="380" rx="20" fill="#F0FDF4" />
          {/* Sun */}
          <circle cx="96" cy="76" r="34" fill="#FBBF24" />
          <text x="96" y="132" textAnchor="middle" fill="#B45309" fontSize="15" fontWeight="700">Ánh sáng mặt trời</text>
          <path d="M134 94L244 148" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="7 5" />
          <polygon points="240,139 252,152 235,152" fill="#F59E0B" />

          {/* Leaf */}
          <path
            d="M235 235C240 132 335 88 455 112C440 218 355 270 235 235Z"
            fill="#10B981"
            stroke="#047857"
            strokeWidth="3"
          />
          <path d="M212 248L422 132" stroke="#065F46" strokeWidth="4" strokeLinecap="round" />
          <text x="345" y="192" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">Lục lạp (Diệp lục)</text>

          {/* Zoom chloroplast badge */}
          <rect x="495" y="76" width="192" height="114" rx="16" fill="#FFFFFF" stroke="#6EE7B7" strokeWidth="2.5" />
          <text x="591" y="106" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="700">Sản phẩm tạo ra</text>
          <text x="591" y="138" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="600">• Glucose (Tinh bột)</text>
          <text x="591" y="168" textAnchor="middle" fill="#0284C7" fontSize="15" fontWeight="600">• Khí Oxygen (O₂) ↑</text>

          {/* Inputs */}
          <rect x="42" y="256" width="214" height="92" rx="14" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <text x="149" y="288" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">Nước từ rễ (Mạch gỗ)</text>
          <text x="149" y="318" textAnchor="middle" fill="#334155" fontSize="14">Đi lên qua thân tới gân lá</text>

          <rect x="464" y="246" width="222" height="98" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="575" y="278" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">Khí CO₂ qua Khí khổng</text>
          <text x="575" y="308" textAnchor="middle" fill="#334155" fontSize="14">Khuếch tán vào tế bào thịt lá</text>

          <path d="M446 146H488" stroke="#059669" strokeWidth="3.5" />
          <polygon points="484,139 496,146 484,153" fill="#059669" />
          <path d="M462 276L402 222" stroke="#0284C7" strokeWidth="3" />
          <polygon points="400,231 394,216 409,220" fill="#0284C7" />
        </svg>
      );

    case 'photosynthesis-factors':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="4 yếu tố ảnh hưởng đến quang hợp">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          <circle cx="360" cy="190" r="78" fill="#10B981" />
          <text x="360" y="185" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700">QUANG HỢP</text>
          <text x="360" y="210" textAnchor="middle" fill="#D1FAE5" fontSize="14">Cường độ tối ưu</text>

          {/* 4 Factor cards */}
          <rect x="40" y="42" width="210" height="110" rx="16" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="145" y="78" textAnchor="middle" fill="#B45309" fontSize="16" fontWeight="700">1. Ánh sáng</text>
          <text x="145" y="108" textAnchor="middle" fill="#334155" fontSize="14">Cây ưa sáng vs Cây ưa bóng</text>
          <text x="145" y="132" textAnchor="middle" fill="#64748B" fontSize="13">Đủ sáng giúp tổng hợp nhanh</text>

          <rect x="470" y="42" width="210" height="110" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="575" y="78" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">2. Nước</text>
          <text x="575" y="108" textAnchor="middle" fill="#334155" fontSize="14">Nguyên liệu &amp; mở khí khổng</text>
          <text x="575" y="132" textAnchor="middle" fill="#64748B" fontSize="13">Thiếu nước → Khí khổng đóng</text>

          <rect x="40" y="228" width="210" height="110" rx="16" fill="#FFFFFF" stroke="#34D399" strokeWidth="2.5" />
          <text x="145" y="264" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="700">3. Khí CO₂</text>
          <text x="145" y="294" textAnchor="middle" fill="#334155" fontSize="14">Không khí chứa ~0,03% CO₂</text>
          <text x="145" y="318" textAnchor="middle" fill="#64748B" fontSize="13">Tăng nhẹ CO₂ → Tăng quang hợp</text>

          <rect x="470" y="228" width="210" height="110" rx="16" fill="#FFFFFF" stroke="#FB923C" strokeWidth="2.5" />
          <text x="575" y="264" textAnchor="middle" fill="#C2410C" fontSize="16" fontWeight="700">4. Nhiệt độ</text>
          <text x="575" y="294" textAnchor="middle" fill="#334155" fontSize="14">Thích hợp nhất: 25°C – 35°C</text>
          <text x="575" y="318" textAnchor="middle" fill="#64748B" fontSize="13">&lt;0°C hoặc &gt;40°C bị ngừng trệ</text>

          <line x1="250" y1="115" x2="294" y2="148" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="470" y1="115" x2="426" y2="148" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="250" y1="265" x2="294" y2="232" stroke="#94A3B8" strokeWidth="2.5" />
          <line x1="470" y1="265" x2="426" y2="232" stroke="#94A3B8" strokeWidth="2.5" />
        </svg>
      );

    case 'experiment-starch-iodine':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Thí nghiệm băng giấy đen che lá và thử tinh bột bằng dung dịch iodine">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Step 1: Leaf with black paper */}
          <rect x="28" y="42" width="204" height="296" rx="16" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="130" y="76" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">1. Che băng giấy đen</text>
          <ellipse cx="130" cy="182" rx="46" ry="74" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
          <rect x="80" y="154" width="100" height="52" rx="4" fill="#1E293B" />
          <text x="130" y="185" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600">Băng đen</text>
          <text x="130" y="286" textAnchor="middle" fill="#334155" fontSize="13">Để tối 2 ngày → Phơi nắng</text>
          <text x="130" y="308" textAnchor="middle" fill="#64748B" fontSize="13">4–6 giờ trước khi ngắt lá</text>

          {/* Step 2: Boil in alcohol */}
          <rect x="258" y="42" width="204" height="296" rx="16" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2" />
          <text x="360" y="76" textAnchor="middle" fill="#C2410C" fontSize="15" fontWeight="700">2. Tẩy diệp lục (Cồn 90°)</text>
          <rect x="306" y="128" width="108" height="106" rx="10" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
          <rect x="336" y="106" width="48" height="108" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <ellipse cx="360" cy="176" rx="14" ry="24" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="360" y="286" textAnchor="middle" fill="#334155" fontSize="13">Đun cách thủy an toàn</text>
          <text x="360" y="308" textAnchor="middle" fill="#64748B" fontSize="13">Lá mất hết màu xanh lục</text>

          {/* Step 3: Iodine result */}
          <rect x="488" y="42" width="204" height="296" rx="16" fill="#FFFFFF" stroke="#818CF8" strokeWidth="2" />
          <text x="590" y="76" textAnchor="middle" fill="#3730A3" fontSize="15" fontWeight="700">3. Nhỏ dung dịch Iodine</text>
          <ellipse cx="590" cy="182" rx="46" ry="74" fill="#312E81" stroke="#1E1B4B" strokeWidth="2.5" />
          <rect x="544" y="154" width="92" height="52" fill="#FDE68A" />
          <text x="590" y="184" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Không hóa tím</text>
          <text x="590" y="286" textAnchor="middle" fill="#312E81" fontSize="13" fontWeight="700">Vùng sáng: Xanh tím</text>
          <text x="590" y="308" textAnchor="middle" fill="#64748B" fontSize="13">Vùng che: Không có tinh bột</text>
        </svg>
      );

    case 'cellular-respiration':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Sơ đồ hô hấp tế bào tại ti thể">
          <rect width="720" height="380" rx="20" fill="#FFFBEB" />
          {/* Mitochondrion */}
          <ellipse cx="360" cy="182" rx="142" ry="74" fill="#FB923C" stroke="#C2410C" strokeWidth="3.5" />
          <path
            d="M244 182C264 150 286 212 310 182C334 150 356 212 380 182C404 150 426 212 450 182C464 164 474 178 480 182"
            fill="none"
            stroke="#FFF7ED"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <text x="360" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">TI THỂ (Nhà máy năng lượng)</text>

          {/* Left inputs */}
          <rect x="28" y="114" width="154" height="136" rx="16" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2" />
          <text x="105" y="148" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">NGUYÊN LIỆU</text>
          <text x="105" y="182" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="600">• Glucose</text>
          <text x="105" y="214" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="600">• Oxygen (O₂)</text>

          {/* Right outputs */}
          <rect x="538" y="102" width="156" height="160" rx="16" fill="#FFFFFF" stroke="#6EE7B7" strokeWidth="2" />
          <text x="616" y="136" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="700">SẢN PHẨM</text>
          <text x="616" y="168" textAnchor="middle" fill="#0F172A" fontSize="15">• Khí CO₂</text>
          <text x="616" y="198" textAnchor="middle" fill="#0F172A" fontSize="15">• Nước (H₂O)</text>
          <text x="616" y="230" textAnchor="middle" fill="#EA580C" fontSize="15" fontWeight="700">• Năng lượng ATP</text>

          <path d="M186 182H210" stroke="#0284C7" strokeWidth="4" />
          <polygon points="208,175 218,182 208,189" fill="#0284C7" />
          <path d="M506 182H530" stroke="#059669" strokeWidth="4" />
          <polygon points="528,175 538,182 528,189" fill="#059669" />

          <text x="360" y="330" textAnchor="middle" fill="#9A3412" fontSize="15" fontWeight="700">
            Hô hấp tế bào diễn ra liên tục cả ngày lẫn đêm ở mọi tế bào sống
          </text>
        </svg>
      );

    case 'respiration-storage':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Ba biện pháp bảo quản nông sản dựa trên kiểm soát hô hấp">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          <text x="360" y="48" textAnchor="middle" fill="#0C4A6E" fontSize="18" fontWeight="700">
            3 BIỆN PHÁP GIẢM HÔ HẤP ĐỂ BẢO QUẢN NÔNG SẢN LÂU HỎNG
          </text>

          <rect x="36" y="84" width="198" height="246" rx="16" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="2.5" />
          <circle cx="135" cy="142" r="30" fill="#FEF3C7" />
          <text x="135" y="148" textAnchor="middle" fill="#D97706" fontSize="16" fontWeight="700">KHÔ</text>
          <text x="135" y="204" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">Bảo quản khô</text>
          <text x="135" y="236" textAnchor="middle" fill="#475569" fontSize="14">Phơi / sấy thóc, ngô, đậu</text>
          <text x="135" y="262" textAnchor="middle" fill="#475569" fontSize="14">→ Giảm độ ẩm xuống thấp</text>
          <text x="135" y="294" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="600">Hạt không nảy mầm</text>

          <rect x="261" y="84" width="198" height="246" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
          <circle cx="360" cy="142" r="30" fill="#E0F2FE" />
          <text x="360" y="148" textAnchor="middle" fill="#0284C7" fontSize="16" fontWeight="700">4°C</text>
          <text x="360" y="204" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">Bảo quản lạnh</text>
          <text x="360" y="236" textAnchor="middle" fill="#475569" fontSize="14">Ngăn mát tủ lạnh, kho lạnh</text>
          <text x="360" y="262" textAnchor="middle" fill="#475569" fontSize="14">→ Giảm tốc độ enzyme</text>
          <text x="360" y="294" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="600">Rau quả tươi lâu</text>

          <rect x="486" y="84" width="198" height="246" rx="16" fill="#FFFFFF" stroke="#34D399" strokeWidth="2.5" />
          <circle cx="585" cy="142" r="30" fill="#DCFCE7" />
          <text x="585" y="148" textAnchor="middle" fill="#059669" fontSize="15" fontWeight="700">CO₂↑</text>
          <text x="585" y="204" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">Hút chân không</text>
          <text x="585" y="236" textAnchor="middle" fill="#475569" fontSize="14">Giảm O₂ / Tăng khí CO₂</text>
          <text x="585" y="262" textAnchor="middle" fill="#475569" fontSize="14">→ Ức chế hô hấp mạnh</text>
          <text x="585" y="294" textAnchor="middle" fill="#047857" fontSize="13" fontWeight="600">Giữ nguyên dinh dưỡng</text>
        </svg>
      );

    case 'experiment-limewater-co2':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Thí nghiệm hạt nảy mầm thải CO2 làm đục nước vôi trong">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Jar A: Germinating seeds */}
          <rect x="52" y="42" width="286" height="296" rx="18" fill="#FFFFFF" stroke="#10B981" strokeWidth="2.5" />
          <text x="195" y="76" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="700">Bình A: Hạt đang nảy mầm</text>
          <rect x="96" y="100" width="198" height="162" rx="18" fill="#F0FDF4" stroke="#059669" strokeWidth="2" />
          <rect x="136" y="92" width="118" height="12" rx="4" fill="#0F172A" />
          {/* Germinating beans */}
          <circle cx="136" cy="232" r="10" fill="#84CC16" />
          <circle cx="162" cy="236" r="10" fill="#65A30D" />
          <circle cx="148" cy="216" r="10" fill="#84CC16" />
          {/* Cup with cloudy limewater */}
          <rect x="206" y="190" width="64" height="58" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <rect x="208" y="212" width="60" height="34" fill="#E2E8F0" />
          <rect x="208" y="210" width="60" height="6" fill="#CBD5E1" />
          <text x="238" y="178" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="700">Váng trắng đục</text>
          <text x="195" y="294" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="700">Thải nhiều khí CO₂</text>
          <text x="195" y="318" textAnchor="middle" fill="#475569" fontSize="13">→ Làm đục nước vôi trong</text>

          {/* Jar B: Boiled seeds (Control) */}
          <rect x="382" y="42" width="286" height="296" rx="18" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
          <text x="525" y="76" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">Bình B: Hạt luộc chín (Đối chứng)</text>
          <rect x="426" y="100" width="198" height="162" rx="18" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
          <rect x="466" y="92" width="118" height="12" rx="4" fill="#0F172A" />
          <circle cx="466" cy="232" r="10" fill="#A16207" />
          <circle cx="492" cy="236" r="10" fill="#854D0E" />
          <circle cx="478" cy="216" r="10" fill="#A16207" />
          {/* Cup with clear limewater */}
          <rect x="536" y="190" width="64" height="58" rx="6" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <rect x="538" y="212" width="60" height="34" fill="#E0F2FE" />
          <text x="568" y="178" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">Vẫn trong suốt</text>
          <text x="525" y="294" textAnchor="middle" fill="#475569" fontSize="14" fontWeight="700">Tế bào đã chết, không hô hấp</text>
          <text x="525" y="318" textAnchor="middle" fill="#64748B" fontSize="13">→ Không thải CO₂</text>
        </svg>
      );

    case 'gas-exchange-organs':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Cấu tạo khí khổng và 4 cơ quan trao đổi khí ở động vật">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Left: Stomata */}
          <rect x="28" y="38" width="248" height="304" rx="16" fill="#FFFFFF" stroke="#34D399" strokeWidth="2.5" />
          <text x="152" y="72" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="700">Thực vật: Khí khổng</text>
          <path d="M144 120C100 130 98 228 144 238C128 206 128 152 144 120Z" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
          <path d="M160 120C204 130 206 228 160 238C176 206 176 152 160 120Z" fill="#10B981" stroke="#065F46" strokeWidth="2.5" />
          <text x="152" y="184" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">Khe mở</text>
          <text x="152" y="274" textAnchor="middle" fill="#334155" fontSize="14">2 tế bào hình hạt đậu</text>
          <text x="152" y="300" textAnchor="middle" fill="#059669" fontSize="13" fontWeight="600">No nước → Mở · Thiếu nước → Đóng</text>

          {/* Right: 4 Animal gas exchange organs */}
          <text x="498" y="64" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">4 cơ quan trao đổi khí ở Động vật</text>

          <rect x="304" y="88" width="184" height="114" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="396" y="122" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">1. Qua da ẩm</text>
          <text x="396" y="152" textAnchor="middle" fill="#334155" fontSize="14">Giun đất, ếch nhái</text>
          <text x="396" y="178" textAnchor="middle" fill="#64748B" fontSize="13">Khí khuếch tán qua da</text>

          <rect x="506" y="88" width="184" height="114" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="598" y="122" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">2. Hệ ống khí</text>
          <text x="598" y="152" textAnchor="middle" fill="#334155" fontSize="14">Châu chấu, côn trùng</text>
          <text x="598" y="178" textAnchor="middle" fill="#64748B" fontSize="13">Qua lỗ thở tới tế bào</text>

          <rect x="304" y="220" width="184" height="122" rx="14" fill="#FFFFFF" stroke="#BAE6FD" strokeWidth="2" />
          <text x="396" y="254" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">3. Qua mang</text>
          <text x="396" y="284" textAnchor="middle" fill="#334155" fontSize="14">Cá, tôm, cua</text>
          <text x="396" y="310" textAnchor="middle" fill="#64748B" fontSize="13">Lấy O₂ hòa tan trong nước</text>

          <rect x="506" y="220" width="184" height="122" rx="14" fill="#FFFFFF" stroke="#FDBA74" strokeWidth="2.5" />
          <text x="598" y="254" textAnchor="middle" fill="#C2410C" fontSize="15" fontWeight="700">4. Qua phổi</text>
          <text x="598" y="284" textAnchor="middle" fill="#334155" fontSize="14">Chim, thú &amp; con người</text>
          <text x="598" y="310" textAnchor="middle" fill="#64748B" fontSize="13">Trao đổi tại phế nang</text>
        </svg>
      );

    case 'water-nutrients-role':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Cấu tạo phân tử nước phân cực và 4 nhóm chất dinh dưỡng">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Left: Polar Water Molecule */}
          <rect x="34" y="42" width="268" height="296" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="168" y="76" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">Phân tử nước (H₂O)</text>
          <line x1="168" y1="158" x2="112" y2="218" stroke="#0284C7" strokeWidth="6" />
          <line x1="168" y1="158" x2="224" y2="218" stroke="#0284C7" strokeWidth="6" />
          <circle cx="168" cy="158" r="36" fill="#EF4444" />
          <text x="168" y="164" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="700">O (-)</text>
          <circle cx="112" cy="218" r="24" fill="#0284C7" />
          <text x="112" y="224" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">H (+)</text>
          <circle cx="224" cy="218" r="24" fill="#0284C7" />
          <text x="224" y="224" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="700">H (+)</text>
          <text x="168" y="286" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="600">Tính phân cực → Dung môi hòa tan</text>
          <text x="168" y="310" textAnchor="middle" fill="#64748B" fontSize="13">Chiếm ~70% khối lượng cơ thể</text>

          {/* Right: 4 nutrient groups */}
          <text x="510" y="68" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="700">4 nhóm dưỡng chất cần thiết</text>
          <rect x="330" y="88" width="356" height="56" rx="12" fill="#FEF3C7" stroke="#FBBF24" strokeWidth="2" />
          <text x="350" y="122" fill="#92400E" fontSize="15" fontWeight="700">Carbohydrate (Tinh bột):</text>
          <text x="540" y="122" fill="#334155" fontSize="14">Năng lượng chính</text>

          <rect x="330" y="156" width="356" height="56" rx="12" fill="#DCFCE7" stroke="#34D399" strokeWidth="2" />
          <text x="350" y="190" fill="#065F46" fontSize="15" fontWeight="700">Protein (Chất đạm):</text>
          <text x="515" y="190" fill="#334155" fontSize="14">Xây dựng tế bào, cơ</text>

          <rect x="330" y="224" width="356" height="56" rx="12" fill="#FFEDD5" stroke="#FB923C" strokeWidth="2" />
          <text x="350" y="258" fill="#9A3412" fontSize="15" fontWeight="700">Lipid (Chất béo):</text>
          <text x="492" y="258" fill="#334155" fontSize="14">Dự trữ &amp; giữ ấm</text>

          <rect x="330" y="292" width="356" height="46" rx="12" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
          <text x="350" y="321" fill="#0369A1" fontSize="15" fontWeight="700">Vitamin &amp; Khoáng:</text>
          <text x="504" y="321" fill="#334155" fontSize="14">Tăng đề kháng, chắc xương</text>
        </svg>
      );

    case 'plant-xylem-phloem':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Con đường hấp thụ nước ở rễ và hai dòng mạch gỗ mạch rây">
          <rect width="720" height="380" rx="20" fill="#F0FDF4" />
          {/* Soil & Root */}
          <rect x="0" y="290" width="720" height="90" fill="#FEF3C7" />
          <path d="M360 288C336 318 292 332 254 342M360 288C384 322 428 336 468 344M360 288V356" stroke="#92400E" strokeWidth="5" strokeLinecap="round" />
          <text x="150" y="340" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="700">Tế bào lông hút ở rễ</text>
          <text x="572" y="340" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">Hút nước &amp; muối khoáng</text>

          {/* Stem with Xylem (blue up) & Phloem (amber down) */}
          <rect x="312" y="96" width="96" height="196" rx="14" fill="#FFFFFF" stroke="#15803D" strokeWidth="3" />
          {/* Xylem channel */}
          <rect x="326" y="110" width="28" height="168" rx="8" fill="#BAE6FD" />
          <path d="M340 264V126" stroke="#0284C7" strokeWidth="4" />
          <polygon points="333,130 340,116 347,130" fill="#0284C7" />
          {/* Phloem channel */}
          <rect x="366" y="110" width="28" height="168" rx="8" fill="#FDE68A" />
          <path d="M380 124V262" stroke="#D97706" strokeWidth="4" />
          <polygon points="373,258 380,272 387,258" fill="#D97706" />

          {/* Crown leaves */}
          <ellipse cx="360" cy="68" rx="108" ry="38" fill="#10B981" stroke="#047857" strokeWidth="2.5" />
          <text x="360" y="74" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">LÁ CÂY (Quang hợp &amp; Thoát hơi nước)</text>

          {/* Left explanation: Xylem */}
          <rect x="36" y="128" width="242" height="118" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="157" y="162" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">Dòng Mạch gỗ (Đi lên ↑)</text>
          <text x="157" y="194" textAnchor="middle" fill="#334155" fontSize="14">Vận chuyển Nước &amp; Muối khoáng</text>
          <text x="157" y="220" textAnchor="middle" fill="#64748B" fontSize="13">Từ rễ → thân → lá</text>

          {/* Right explanation: Phloem */}
          <rect x="442" y="128" width="242" height="118" rx="16" fill="#FFFFFF" stroke="#FBBF24" strokeWidth="2.5" />
          <text x="563" y="162" textAnchor="middle" fill="#B45309" fontSize="16" fontWeight="700">Dòng Mạch rây (Đi xuống ↓)</text>
          <text x="563" y="194" textAnchor="middle" fill="#334155" fontSize="14">Vận chuyển Chất hữu cơ (Đường)</text>
          <text x="563" y="220" textAnchor="middle" fill="#64748B" fontSize="13">Từ lá → thân, rễ, củ, quả</text>
        </svg>
      );

    case 'animal-digestion-circulation':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Sơ đồ hệ tiêu hóa và hai vòng tuần hoàn ở người">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Left: Digestive tract flow */}
          <rect x="32" y="38" width="270" height="304" rx="16" fill="#FFFFFF" stroke="#FB923C" strokeWidth="2.5" />
          <text x="167" y="72" textAnchor="middle" fill="#C2410C" fontSize="16" fontWeight="700">Hệ tiêu hóa ở người</text>
          <rect x="64" y="94" width="206" height="38" rx="10" fill="#FFF7ED" stroke="#FDBA74" />
          <text x="167" y="118" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="600">1. Miệng &amp; Thực quản</text>
          <rect x="64" y="148" width="206" height="38" rx="10" fill="#FFF7ED" stroke="#FDBA74" />
          <text x="167" y="172" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="600">2. Dạ dày (Co bóp &amp; dịch vị)</text>
          <rect x="64" y="202" width="206" height="46" rx="10" fill="#DCFCE7" stroke="#10B981" strokeWidth="2" />
          <text x="167" y="223" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="700">3. Ruột non</text>
          <text x="167" y="241" textAnchor="middle" fill="#047857" fontSize="12">Hấp thụ chính vào máu</text>
          <rect x="64" y="264" width="206" height="38" rx="10" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="167" y="288" textAnchor="middle" fill="#334155" fontSize="14">4. Ruột già → Hậu môn</text>

          {/* Right: 2 Circulatory loops */}
          <rect x="334" y="38" width="354" height="304" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="511" y="72" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">2 vòng tuần hoàn máu</text>

          <rect x="436" y="92" width="150" height="44" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
          <text x="511" y="119" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="700">PHỔI (Nhận O₂)</text>

          <rect x="451" y="170" width="120" height="56" rx="14" fill="#EF4444" />
          <text x="511" y="196" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="700">TIM</text>
          <text x="511" y="216" textAnchor="middle" fill="#FEE2E2" fontSize="12">4 ngăn bơm máu</text>

          <rect x="406" y="264" width="210" height="48" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
          <text x="511" y="286" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="700">CÁC CƠ QUAN &amp; TẾ BÀO</text>
          <text x="511" y="304" textAnchor="middle" fill="#78350F" fontSize="12">Nhận O₂, dinh dưỡng · Thải CO₂</text>

          <text x="382" y="154" textAnchor="middle" fill="#0284C7" fontSize="12" fontWeight="700">Vòng nhỏ</text>
          <text x="638" y="250" textAnchor="middle" fill="#DC2626" fontSize="12" fontWeight="700">Vòng lớn</text>
          <path d="M466 170V138" stroke="#0284C7" strokeWidth="3" />
          <path d="M556 138V170" stroke="#EF4444" strokeWidth="3" />
          <path d="M556 226V262" stroke="#EF4444" strokeWidth="3" />
          <path d="M466 262V226" stroke="#0284C7" strokeWidth="3" />
        </svg>
      );

    case 'experiment-colored-flower':
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Thí nghiệm cắm cành hoa trắng vào nước pha màu thực phẩm">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Cup A: Red dyed water */}
          <rect x="44" y="42" width="280" height="296" rx="16" fill="#FFFFFF" stroke="#FDA4AF" strokeWidth="2.5" />
          <text x="184" y="74" textAnchor="middle" fill="#BE123C" fontSize="16" fontWeight="700">Cốc A: Nước pha màu đỏ</text>
          {/* Flower turning pink-red */}
          <line x1="184" y1="158" x2="184" y2="274" stroke="#15803D" strokeWidth="6" />
          <line x1="184" y1="158" x2="184" y2="274" stroke="#E11D48" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="164" cy="134" r="18" fill="#FDA4AF" stroke="#E11D48" strokeWidth="2" />
          <circle cx="204" cy="134" r="18" fill="#FDA4AF" stroke="#E11D48" strokeWidth="2" />
          <circle cx="184" cy="114" r="18" fill="#FECDD3" stroke="#E11D48" strokeWidth="2" />
          <circle cx="184" cy="144" r="14" fill="#FDE047" />
          {/* Beaker */}
          <rect x="134" y="218" width="100" height="74" rx="8" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2.5" />
          <text x="184" y="316" textAnchor="middle" fill="#BE123C" fontSize="14" fontWeight="700">Sau 1–2 giờ: Cánh hoa nhuộm đỏ</text>

          {/* Right: Cross section of stem */}
          <rect x="356" y="42" width="320" height="296" rx="16" fill="#FFFFFF" stroke="#7DD3FC" strokeWidth="2.5" />
          <text x="516" y="74" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="700">Soi lát cắt ngang thân (Kính lúp)</text>
          <circle cx="516" cy="186" r="76" fill="#DCFCE7" stroke="#15803D" strokeWidth="4" />
          {/* Ring of dyed xylem bundles */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const cx = 516 + Math.cos(rad) * 48;
            const cy = 186 + Math.sin(rad) * 48;
            return <circle key={deg} cx={cx} cy={cy} r="9" fill="#E11D48" stroke="#881337" strokeWidth="1.5" />;
          })}
          <text x="516" y="191" textAnchor="middle" fill="#166534" fontSize="13" fontWeight="700">Lõi thân</text>
          <text x="516" y="294" textAnchor="middle" fill="#BE123C" fontSize="14" fontWeight="700">Các chấm đỏ = Bó mạch gỗ</text>
          <text x="516" y="318" textAnchor="middle" fill="#475569" fontSize="13">Chứng tỏ nước màu đi lên qua mạch gỗ</text>
        </svg>
      );

    case 'experiment-transpiration':
    default:
      return (
        <svg viewBox="0 0 720 380" className={className} role="img" aria-label="Thí nghiệm túi nilon trùm lá và giấy tẩm Cobalt chloride chứng minh thoát hơi nước">
          <rect width="720" height="380" rx="20" fill="#F0F9FF" />
          {/* Left: Plastic bag method */}
          <rect x="32" y="38" width="314" height="304" rx="16" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="2.5" />
          <text x="189" y="70" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">Cách A: Túi nilon trùm cây</text>
          {/* Pot 1 with leaves */}
          <rect x="64" y="100" width="110" height="122" rx="24" fill="#E0F2FE" fillOpacity="0.6" stroke="#0284C7" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="119" y1="226" x2="119" y2="146" stroke="#15803D" strokeWidth="4" />
          <ellipse cx="98" cy="158" rx="18" ry="10" fill="#10B981" />
          <ellipse cx="140" cy="148" rx="18" ry="10" fill="#10B981" />
          <circle cx="84" cy="124" r="4" fill="#0284C7" />
          <circle cx="152" cy="128" r="4" fill="#0284C7" />
          <circle cx="122" cy="116" r="4" fill="#0284C7" />
          <rect x="92" y="226" width="54" height="38" rx="6" fill="#D97706" />
          <text x="119" y="286" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="700">Còn lá: Đọng nước</text>

          {/* Pot 2 without leaves */}
          <rect x="204" y="100" width="110" height="122" rx="24" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" strokeDasharray="5 4" />
          <line x1="259" y1="226" x2="259" y2="152" stroke="#15803D" strokeWidth="4" />
          <rect x="232" y="226" width="54" height="38" rx="6" fill="#D97706" />
          <text x="259" y="286" textAnchor="middle" fill="#64748B" fontSize="13" fontWeight="700">Ngắt lá: Khô ráo</text>
          <text x="189" y="318" textAnchor="middle" fill="#334155" fontSize="13">Lá là cơ quan thoát hơi nước chính</text>

          {/* Right: CoCl2 paper method */}
          <rect x="374" y="38" width="314" height="304" rx="16" fill="#FFFFFF" stroke="#F472B6" strokeWidth="2.5" />
          <text x="531" y="70" textAnchor="middle" fill="#BE185D" fontSize="15" fontWeight="700">Cách B: Giấy tẩm CoCl₂ khô</text>
          <ellipse cx="531" cy="182" rx="98" ry="44" fill="#10B981" stroke="#047857" strokeWidth="2.5" />
          {/* Upper face paper */}
          <rect x="448" y="114" width="76" height="44" rx="8" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="2" />
          <text x="486" y="140" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Mặt trên</text>
          {/* Lower face paper turning pink fast */}
          <rect x="538" y="206" width="84" height="46" rx="8" fill="#F9A8D4" stroke="#BE185D" strokeWidth="2" />
          <text x="580" y="233" textAnchor="middle" fill="#831843" fontSize="12" fontWeight="700">Mặt dưới</text>

          <text x="531" y="288" textAnchor="middle" fill="#BE185D" fontSize="13" fontWeight="700">Xanh lam → Hồng nhanh hơn ở mặt dưới</text>
          <text x="531" y="314" textAnchor="middle" fill="#475569" fontSize="13">Do mặt dưới có nhiều khí khổng hơn</text>
        </svg>
      );
  }
}
