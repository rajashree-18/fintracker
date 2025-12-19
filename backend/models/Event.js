const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema(
  {
    eventName: String,
    date: Date,

    income: {
      total: Number,
    },

    expenses: {
      chef: Number,
      helpers: Number,
      groceries: Number,
      transport: Number,
      others: Number,
    },

    totalExpense: Number,
    profit: Number,
  },
  { timestamps: true }
);



EventSchema.pre("save", function () {
  const e = this.expenses || {};

  const totalExpense =
    Number(e.chef || 0) +
    Number(e.helpers || 0) +
    Number(e.groceries || 0) +
    Number(e.transport || 0) +
    Number(e.others || 0);

  const incomeTotal = Number(this.income?.total || 0);

  this.totalExpense = totalExpense;
  this.profit = incomeTotal - totalExpense;
});

module.exports = mongoose.model("Event", EventSchema);
