import React from "react";

// export default function Home() {
//   return (
//     <section
//       className="relative bg-background min-h-[80vh] flex flex-col justify-center items-center text-center px-6"
//       style={{
//         backgroundImage:
//           "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1470&q=80')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//       }}
//     >
//       <div className="absolute inset-0 bg-primary/70"></div>
//       <div className="relative z-10 max-w-3xl text-white">
//         <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading drop-shadow-lg">
//           Taste the Authentic Flavors of India
//         </h1>
//         <p className="mb-8 text-lg drop-shadow-md">
//           South & North Indian delicacies delivered fresh to your doorstep.
//         </p>
//         <button className="bg-secondary text-primary font-semibold px-8 py-3 rounded shadow-lg hover:bg-secondary-dark transition">
//           Order Now
//         </button>
//       </div>
//     </section>
//   );
// }
import { useNavigate } from "react-router-dom";


export default function Dashboard() {
const navigate = useNavigate();


return (
<div className="min-h-screen flex justify-center p-4">
<div className="w-full max-w-md space-y-6">
<h1 className="text-2xl font-bold">Dashboard</h1>


<div className="grid grid-cols-2 gap-4">
<Stat title="Income" value="₹45000" />
<Stat title="Expense" value="₹32000" />
<Stat title="Profit" value="₹13000" positive />
<Stat title="Events" value="8" />
</div>


<button
onClick={() => navigate("/add")}
className="w-full bg-yellow-400 font-bold py-3 rounded-lg"
>
+ Add Event
</button>
</div>
</div>
);
}


function Stat({ title, value, positive }) {
return (
<div className="bg-white rounded-xl shadow p-4">
<p className="text-sm text-gray-500">{title}</p>
<p className={`text-xl font-bold ${positive ? "text-green-600" : ""}`}>
{value}
</p>
</div>
);
}