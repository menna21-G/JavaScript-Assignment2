const orders=[
{
     id:11,
    status :"valid",
    stockAvailable:true,
    amount :3,
},

{
 id:12,
 status :"invalid",
  stockAvailable:false,
   amount :5,
},

{
    id:21,
 status :"cancelled",
  stockAvailable:false,
   amount :2,
},

 {
        id: 22,
        status: "valid",
        stockAvailable: true,
        amount: 10,
    }
];

let totalRevenue = 0;
let successfulOrders = 0;
let processedOrders = 0;

let skippedInRow = 0;
let stockFailures = 0;

let message = "";

for(i=0;i<orders.length;i++){
    if(orders[i].status==="valid"&&orders[i].stockAvailable===true){
        console.log("Processed order:",orders[i].id);
         totalRevenue += orders[i].amount;
         successfulOrders++;
         processedOrders++;

         skippedInRow = 0;
    } else {

        console.log("Skipped order:", orders[i].id);

        skippedInRow++;

        if (orders[i].stockAvailable === false) {
            stockFailures++;
        }
    }
    
     if (skippedInRow === 3 || stockFailures === 3) {

        message = "System stopped due to critical failure";
        break;

    }
}


console.log({
    totalRevenue,
    successfulOrders,
    processedOrders,
    message
});





