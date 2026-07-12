"use client";

interface OrderItem {
  id: string;
  orderNumber: number;
  date: string;
  customer: string;
  phone: string;
  delivery: string;
  productTitle: string;
  quantity: number;
  earnings: number;
  status: string;
}

interface SellerOrdersBlockProps {
  orders: OrderItem[];
}

export default function SellerOrdersBlock({ orders }: SellerOrdersBlockProps) {
  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight px-1">Замовлення моїх товарів</h3>
      
      {orders.length === 0 ? (
        <div className="bg-white border border-gray-100 p-8 rounded-3xl text-center text-xs font-bold text-gray-400">
          Покупці ще не замовляли товари вашого бренду.
        </div>
      ) : (
        orders.map((o) => (
          <div key={o.id} className="bg-white border border-gray-100 rounded-3xl p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3 border-gray-100">
              <div className="text-sm font-extrabold text-slate-900">
                Чек <span className="font-mono text-gray-400">#{o.orderNumber}</span> від {o.date}
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-wider ${
                o.status === "DELIVERED" ? "bg-emerald-50 text-emerald-600" :
                o.status === "PENDING" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
              }`}>{o.status}</span>
            </div>
            
            <div className="text-xs sm:text-sm font-semibold space-y-1.5 text-gray-500">
              <p><span className="text-gray-400 font-medium">Товар:</span> <span className="text-slate-900 font-extrabold">{o.productTitle}</span> (x{o.quantity} од.)</p>
              <p><span className="text-gray-400 font-medium">Покупець:</span> {o.customer} ({o.phone})</p>
              <p><span className="text-gray-400 font-medium">Доставка:</span> 📍 {o.delivery}</p>
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-100 text-sm font-black bg-gray-50/50 -mx-5 -mb-5 p-4 rounded-b-3xl">
              <span className="text-gray-400">Мій заробіток з позиції:</span>
              <span className="text-blue-600 text-base">{o.earnings.toLocaleString("uk-UA")} ₴</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
}
