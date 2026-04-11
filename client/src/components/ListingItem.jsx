// import { Link } from 'react-router-dom';
// import { MdLocationOn, MdVerified } from 'react-icons/md';
// import { FaLeaf, FaWater, FaUsers, FaShieldAlt } from 'react-icons/fa';
// import { FiUsers } from 'react-icons/fi';

// export default function ListingItem({ listing }) {
//   const formatPrice = (price) =>
//     new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

//   const statusColor = {
//     available: 'bg-green-100 text-green-700',
//     limited: 'bg-yellow-100 text-yellow-700',
//     booked: 'bg-red-100 text-red-700',
//   };

//   const statusLabel = {
//     available: 'Available',
//     limited: 'Limited',
//     booked: 'Fully Booked',
//   };

//   return (
//     <div className="bg-white shadow-md hover:shadow-xl transition-all overflow-hidden rounded-2xl w-full group">
//       <Link to={`/listing/${listing._id}`}>
//         <div className="relative overflow-hidden">
//           <img
//             src={listing.imageUrls[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600'}
//             alt="listing cover"
//             className="h-[220px] w-full object-cover group-hover:scale-105 transition-transform duration-500"
//           />

//           {/* Badges overlay */}
//           <div className="absolute top-2 left-2 flex flex-col gap-1">
//             {listing.authorityVerified && (
//               <span className="flex items-center gap-1 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
//                 <MdVerified className="text-xs" /> Verified
//               </span>
//             )}
//             {listing.nearGanga && (
//               <span className="flex items-center gap-1 bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">
//                 <FaWater className="text-xs" /> Near Ganga
//               </span>
//             )}
//             {listing.pureVegetarian && (
//               <span className="flex items-center gap-1 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
//                 <FaLeaf className="text-xs" /> Pure Veg
//               </span>
//             )}
//           </div>

//           {/* Top right: type + status */}
//           <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
//             <span className={`text-xs px-2 py-1 rounded-full font-semibold ${listing.type === 'rent' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
//               {listing.type === 'rent' ? 'Rent' : 'Sale'}
//             </span>
//             {listing.availabilityStatus && (
//               <span className={`text-xs px-2 py-1 rounded-full font-semibold ${statusColor[listing.availabilityStatus]}`}>
//                 {statusLabel[listing.availabilityStatus]}
//               </span>
//             )}
//           </div>

//           {/* Shared room badge */}
//           {listing.sharedRoomAvailable && (
//             <div className="absolute bottom-2 left-2">
//               <span className="flex items-center gap-1 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
//                 <FiUsers className="text-xs" /> {listing.availableBeds ? `${listing.availableBeds} beds open` : 'Shared Room'}
//               </span>
//             </div>
//           )}

//           {/* Budget category */}
//           {listing.budgetCategory && (
//             <div className="absolute bottom-2 right-2">
//               <span className="bg-black/60 text-white text-xs px-2 py-1 rounded-full capitalize">
//                 {listing.budgetCategory === 'budget' ? '💰' : listing.budgetCategory === 'premium' ? '⭐' : '🏠'} {listing.budgetCategory}
//               </span>
//             </div>
//           )}
//         </div>

//         <div className="p-4 flex flex-col gap-2">
//           <p className="truncate text-lg font-semibold text-slate-700">{listing.name}</p>

//           <div className="flex items-center gap-1">
//             <MdLocationOn className="h-4 w-4 text-orange-500 flex-shrink-0" />
//             <p className="text-sm text-gray-600 truncate">{listing.address}</p>
//           </div>

//           {listing.distanceFromGhat && (
//             <p className="text-xs text-cyan-600 flex items-center gap-1">
//               <FaWater className="text-xs" /> {listing.distanceFromGhat} km from nearest ghat
//             </p>
//           )}

//           <p className="text-sm text-gray-600 line-clamp-2">{listing.description}</p>

//           <div className="flex items-center justify-between mt-1">
//             <div>
//               <p className="text-orange-500 font-bold text-lg">
//                 {formatPrice(listing.offer ? listing.discountPrice : listing.regularPrice)}
//                 {listing.type === 'rent' && <span className="text-sm font-normal text-gray-500">/mo</span>}
//               </p>
//               {listing.weeklyDiscount > 0 && (
//                 <p className="text-xs text-green-600">{listing.weeklyDiscount}% off for 7+ days</p>
//               )}
//             </div>
//             <div className="text-right text-xs text-gray-500">
//               <div>{listing.bedrooms} bed · {listing.bathrooms} bath</div>
//             </div>
//           </div>
//         </div>
//       </Link>
//     </div>
//   );
// }


import { Link } from 'react-router-dom';
import { MdLocationOn, MdVerified } from 'react-icons/md';
import { FaLeaf, FaWater, FaShieldAlt, FaBus, FaShip, FaBiking, FaUtensils } from 'react-icons/fa';
import { FiUsers } from 'react-icons/fi';

const SUB_TYPE_LABEL = {
  dharamshala: '🛕 Dharamshala',
  gupta:       '🏘️ Gupta',
  tent:        '⛺ Tent',
  guesthouse:  '🛎️ Guesthouse',
  apartment:   '🏢 Apartment',
  house:       '🏠 House',
  hotel:       '🏨 Hotel',
};

const ACCURACY_COLOR = (score) => {
  if (score >= 80) return 'bg-green-100 text-green-700';
  if (score >= 50) return 'bg-yellow-100 text-yellow-700';
  return 'bg-red-100 text-red-600';
};

export default function ListingItem({ listing }) {
  const formatPrice = (price) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(price);

  const statusColor = {
    available: 'bg-green-100 text-green-700',
    limited:   'bg-yellow-100 text-yellow-700',
    booked:    'bg-red-100 text-red-700',
  };
  const statusLabel = { available: 'Available', limited: 'Limited', booked: 'Fully Booked' };

  // Check transport options
  const hasBoat   = listing.transport?.parateBoat;
  const hasRiksha = listing.transport?.riksha;
  const hasBus    = listing.transport?.yatraBus;

  // Check dining
  const hasMeals  = listing.diningOptions?.allMealsIncluded;
  const hasBreakfast = listing.diningOptions?.breakfastIncluded;

  return (
    <div className="bg-white shadow-md hover:shadow-xl transition-all overflow-hidden rounded-2xl w-full group">
      <Link to={`/listing/${listing._id}`}>
        <div className="relative overflow-hidden">
          <img
            src={listing.imageUrls?.[0] || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600'}
            alt="listing cover"
            className="h-[220px] w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />

          {/* Top-left badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {listing.authorityVerified && (
              <span className="flex items-center gap-1 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">
                <MdVerified className="text-xs" /> Verified
              </span>
            )}
            {listing.nearGanga && (
              <span className="flex items-center gap-1 bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">
                <FaWater className="text-xs" /> Near Ganga
              </span>
            )}
            {listing.pureVegetarian && (
              <span className="flex items-center gap-1 bg-green-600 text-white text-xs px-2 py-1 rounded-full">
                <FaLeaf className="text-xs" /> Pure Veg
              </span>
            )}
          </div>

          {/* Top-right: sub-type chip + status */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
            {listing.subType && listing.subType !== 'apartment' && (
              <span className="bg-white/90 text-gray-700 text-xs px-2 py-1 rounded-full font-semibold shadow">
                {SUB_TYPE_LABEL[listing.subType] || listing.subType}
              </span>
            )}
            <span className={`text-xs px-2 py-1 rounded-full font-semibold ${listing.type === 'rent' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'}`}>
              {listing.type === 'rent' ? 'Rent' : 'Sale'}
            </span>
            {listing.availabilityStatus && (
              <span className={`text-xs px-2 py-1 rounded-full font-semibold ${statusColor[listing.availabilityStatus]}`}>
                {statusLabel[listing.availabilityStatus]}
              </span>
            )}
          </div>

          {/* Bottom-left: shared room */}
          {listing.sharedRoomAvailable && (
            <div className="absolute bottom-2 left-2">
              <span className="flex items-center gap-1 bg-purple-600 text-white text-xs px-2 py-1 rounded-full">
                <FiUsers className="text-xs" />
                {listing.availableBeds ? `${listing.availableBeds} beds open` : 'Shared'}
              </span>
            </div>
          )}

          {/* Bottom-right: accuracy score */}
          {listing.accuracyScore > 0 && (
            <div className="absolute bottom-2 right-2">
              <span className={`text-xs px-2 py-1 rounded-full font-bold ${ACCURACY_COLOR(listing.accuracyScore)}`}>
                {listing.accuracyScore}% accurate
              </span>
            </div>
          )}
        </div>

        <div className="p-4 flex flex-col gap-2">
          <p className="truncate text-lg font-semibold text-slate-700">{listing.name}</p>

          <div className="flex items-center gap-1">
            <MdLocationOn className="h-4 w-4 text-orange-500 flex-shrink-0" />
            <p className="text-sm text-gray-600 truncate">{listing.address}</p>
          </div>

          {listing.distanceFromGhat && (
            <p className="text-xs text-cyan-600 flex items-center gap-1">
              <FaWater className="text-xs" /> {listing.distanceFromGhat} km from ghat
            </p>
          )}

          {/* Transport & dining mini badges */}
          <div className="flex flex-wrap gap-1 mt-0.5">
            {hasBoat   && <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full flex items-center gap-1"><FaShip className="text-xs" /> Boat</span>}
            {hasRiksha && <span className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full flex items-center gap-1"><FaBiking className="text-xs" /> Riksha</span>}
            {hasBus    && <span className="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded-full flex items-center gap-1"><FaBus className="text-xs" /> Yatra Bus</span>}
            {hasMeals  && <span className="text-xs bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded-full flex items-center gap-1"><FaUtensils className="text-xs" /> All Meals</span>}
            {!hasMeals && hasBreakfast && <span className="text-xs bg-yellow-50 text-yellow-600 px-2 py-0.5 rounded-full flex items-center gap-1"><FaUtensils className="text-xs" /> Breakfast</span>}
          </div>

          <p className="text-sm text-gray-600 line-clamp-2">{listing.description}</p>

          <div className="flex items-center justify-between mt-1">
            <div>
              <p className="text-orange-500 font-bold text-lg">
                {formatPrice(listing.offer ? listing.discountPrice : listing.regularPrice)}
                {listing.type === 'rent' && <span className="text-sm font-normal text-gray-500">/mo</span>}
              </p>
              {listing.weeklyDiscount > 0 && (
                <p className="text-xs text-green-600">{listing.weeklyDiscount}% off 7+ days</p>
              )}
            </div>
            <div className="text-right text-xs text-gray-500">
              <div>{listing.bedrooms} bed · {listing.bathrooms} bath</div>
              {listing.budgetCategory && (
                <div className="mt-0.5 capitalize">
                  {listing.budgetCategory === 'budget' ? '💰' : listing.budgetCategory === 'premium' ? '⭐' : '🏠'} {listing.budgetCategory}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}