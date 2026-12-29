import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const Schema = mongoose.Schema;

const UserSchema = new Schema({
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true }
});

UserSchema.methods.comparePassword = function (passw) {
    return bcrypt.compare(passw, this.password);
};

UserSchema.statics.findByUserName = function (username) {
    return this.findOne({ username });
};

UserSchema.pre('save', async function () {
    if (this.isModified('password') || this.isNew) {
        this.password = await bcrypt.hash(this.password, 12);
    }
});

export default mongoose.model('User', UserSchema);
