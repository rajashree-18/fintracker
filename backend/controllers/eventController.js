// const Event = require("../models/Event");

// exports.createEvent = async (req, res) => {
//   const event = await Event.create(req.body);
//   res.json(event);
// };

// exports.getEvents = async (req, res) => {
//   const events = await Event.find().sort({ createdAt: -1 });
//   res.json(events);
// };

// exports.getEventById = async (req, res) => {
//   res.json(await Event.findById(req.params.id));
// };

// // exports.updateEvent = async (req, res) => {
// //   const event = await Event.findById(req.params.id);
// //   Object.assign(event, req.body);
// //   await event.save();
// //   res.json(event);
// // };
// exports.updateEvent = async (req, res) => {
//   const event = await Event.findById(req.params.id);
//   Object.assign(event, req.body);
//   await event.save(); // pre("save") hook recalculates profit
//   res.json(event);
// };


// exports.deleteEvent = async (req, res) => {
//   await Event.findByIdAndDelete(req.params.id);
//   res.json({ message: "Deleted" });
// };
// const Event = require("../models/Event");



// exports.getStats = async (req, res) => {
//   try {
//     // Use MongoDB aggregation to calculate totals
//     const stats = await Event.aggregate([
//       {
//         $group: {
//           _id: null,
//           totalIncome: { $sum: "$income.total" },
//           totalExpense: { $sum: "$totalExpense" },
//           totalProfit: { $sum: "$profit" },
//           totalEvents: { $sum: 1 },
//         },
//       },
//     ]);

//     const result = stats[0] || {
//       totalIncome: 0,
//       totalExpense: 0,
//       totalProfit: 0,
//       totalEvents: 0,
//     };

//     res.json({
//       income: result.totalIncome,
//       expense: result.totalExpense,
//       profit: result.totalProfit,
//       events: result.totalEvents,
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

const Event = require("../models/Event");

// Create a new event
exports.createEvent = async (req, res) => {
  try {
    const event = await Event.create(req.body);
    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all events with recalculated profit and totalExpense

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });

    const updatedEvents = events.map((event) => {
      const e = event.expenses || {};

      const totalExpense =
        Number(e.chef || 0) +
        Number(e.helpers || 0) +
        Number(e.groceries || 0) +
        Number(e.transport || 0) +
        Number(e.others || 0);

      const profit =
        Number(event.income?.total || 0) - totalExpense;

      return {
        ...event.toObject(),
        totalExpense,
        profit,
      };
    });

    res.json(updatedEvents);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};


// Get single event by ID with recalculated profit
exports.getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    const e = event.expenses || {};
    const totalExpense =
      (e.chef || 0) +
      (e.helpers || 0) +
      (e.groceries || 0) +
      (e.transport || 0) +
      (e.others || 0);

    const profit = (event.income?.total || 0) - totalExpense;
    console.log("Profit gained",profit)

    res.json({
      ...event.toObject(),
      totalExpense,
      profit,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update event
exports.updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    Object.assign(event, req.body);
    await event.save(); // recalculates profit via pre-save hook

    res.json(event);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete event
exports.deleteEvent = async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get dashboard stats
exports.getStats = async (req, res) => {
  try {
    const stats = await Event.aggregate([
      {
        $group: {
          _id: null,
          totalIncome: { $sum: "$income.total" },
          totalExpense: { $sum: "$totalExpense" },
          totalProfit: { $sum: "$profit" },
          totalEvents: { $sum: 1 },
        },
      },
    ]);

    const result = stats[0] || {
      totalIncome: 0,
      totalExpense: 0,
      totalProfit: 0,
      totalEvents: 0,
    };

    res.json({
      income: result.totalIncome,
      expense: result.totalExpense,
      profit: result.totalProfit,
      events: result.totalEvents,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
