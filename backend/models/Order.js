const mongoose = require('mongoose');

const orderSchema = mongoose.Schema(
    {
        bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
        razorpayOrderId: { type: String, required: true },
        razorpayPaymentId: { type: String },
        razorpaySignature: { type: String },
        amount: { type: Number, required: true },
        status: { type: String, default: 'created' }, // created, paid
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Order', orderSchema);
