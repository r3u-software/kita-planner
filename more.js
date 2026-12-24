/* More ideas. row: name|capital|profit per working day|pitch|first step|pro|con */
(()=>{const S1=["List 10 possible customers and what they pay today","Start with the smallest setup that can serve one customer well","Do 3 jobs or sales and ask each buyer what to improve","Fix your price from real costs and repeat what sold"];
const sp=[["Equipment",55],["Supplies and first stock",30],["Promotion and transport",15]];
const g=(c,sub,take,rows)=>G("x",c,sub,S1,take,sp,rows);
g("Eco and recycling","Collect and resell","Sorting and steady pickup routes make the money. Check local rules first.",`
Junk shop|30000|800|Buy and sell scrap.|Visit a bigger recycler for buying prices|Steady supply|Dirty work, needs permits
Used cooking oil collection|8000|400|Collect oil for accredited recyclers.|Find an accredited buyer first|Few competitors|Messy transport
Bottle and carton buy-back|5000|300|Gather recyclables by route.|Agree prices with a recycler|Very low capital|Small margin
Upcycled tyre furniture|4000|350|Seats and planters from old tyres.|Make 2 samples|Cheap materials|Slow to sell
Rice hull charcoal briquettes|6000|300|Fuel from farm waste.|Test a small batch safely outdoors|Uses waste|Smoke and drying time`);
g("Education and coaching","Lessons","Parents and adults pay for patient, proven teachers.",`
Review and study center|40000|1000|Small group reviews.|Choose one exam or grade level|Repeat enrolment|Needs space
Music lessons|10000|600|Guitar, keyboard or voice.|Offer one free trial lesson|Flexible hours|Few hours per day
Art class for kids|4000|500|Weekend drawing sessions.|Plan 4 simple projects|Fun, low cost|Seasonal demand
Coding class for kids|8000|700|Beginner programming.|Build a 4-lesson outline|Growing interest|Needs computers
Swimming lessons|3000|800|Summer classes.|Get trained and certified|High summer demand|Safety responsibility
Dance and Zumba class|5000|600|Barangay fitness sessions.|Ask to use a covered court|Group income|Depends on attendance`);
g("Transport and delivery","Vehicle work","Fuel, repairs and franchise rules decide your profit.",`
Tricycle operation|120000|900|Passenger trips on a set route.|Ask the city about franchise slots|Daily cash|Franchise needed
School service|90000|900|Regular pupil transport.|Check school and LTFRB rules|Monthly payments|Heavy safety duty
Small truck hauling|250000|2500|Move goods and household items.|Line up 3 regular clients|High ticket|Very large capital
Parcel drop-off point|10000|300|Receive parcels for couriers.|Apply to official courier programs|Adds store traffic|Small fee per parcel
Water and goods delivery by bike|6000|400|Short-distance delivery.|Offer a weekly route to stores|Cheap to run|Tiring`);
g("Tourism and hospitality","Guests and trips","Good reviews bring the next booking. Ask your tourism office about rules.",`
Local tour guide|5000|900|Guide visitors around your town.|Take the tourism office training|Low capital|Weather and season
Homestay|60000|900|Rent a clean room to travellers.|Check permits and take good photos|Earns from your house|Guest issues
Van rental with driver|300000|2500|Trips and airport runs.|Confirm franchise and insurance rules|Group bookings|Very large capital
Picnic and camping gear rental|20000|500|Tents and tables for outings.|Buy 3 complete sets|Reusable|Weekend only
Travel booking assistant|4000|500|Arrange trips for a service fee.|Partner with an accredited agency|No inventory|Refund problems`);
g("Seasonal","Holiday and school peaks","Big money in short windows. Order early and do not overstock.",`
Christmas parol making|5000|600|Lanterns for the holidays.|Make sample designs by September|High holiday demand|Few months only
Holiday gift baskets|15000|900|Food and gift hampers.|Show 3 sizes to offices|Bulk orders|Leftover stock
Noche buena food orders|8000|1000|Hamon, spaghetti and desserts.|Open pre-orders in November|Paid in advance|Very busy days
Undas candles and flowers|5000|700|Sales near cemeteries.|Get a vending permit early|Sells in days|Only a few days
School opening supplies bundles|12000|700|Ready-made sets for pupils.|Collect school lists|Easy to sell|Short season
Valentine's flowers and treats|6000|900|Bouquets and chocolates.|Take reservations|High margin|Spoils fast
Summer cold treats cart|10000|800|Scramble and iced drinks.|Test recipes in March|Hot weather demand|Rainy season slump`);
g("Health and wellness","Care services","Only offer what you are trained and allowed to do.",`
Fitness coach|8000|800|Personal training.|Get a recognised certificate|Repeat clients|Injury liability
Healthy juice and shake bar|25000|800|Fresh drinks near gyms.|Test 5 recipes|Loyal buyers|Fruit spoilage
Home caregiver placement support|5000|600|Match families with trained caregivers.|Learn agency licensing rules first|Real need|Regulated; licence may apply
Reusable cloth pads and masks|5000|300|Sewn hygiene and care items.|Make washable samples|Uses sewing skill|Make no medical claims
Herbal plant seedlings|3000|250|Common herbs in pots.|Propagate 30 pots|Cheap to start|Avoid cure claims`);
})();
