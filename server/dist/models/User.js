import bcrypt from 'bcryptjs';
import mongoose, { Schema } from 'mongoose';
export const USER_ROLES = ['admin', 'employee'];
const userSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    role: {
        type: String,
        enum: USER_ROLES,
        default: 'employee',
    },
}, {
    timestamps: true,
});
userSchema.pre('save', async function () {
    if (!this.isModified('password'))
        return;
    this.password = await bcrypt.hash(this.password, 10);
});
userSchema.methods.comparePassword = function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};
export const User = mongoose.model('User', userSchema);
//# sourceMappingURL=User.js.map