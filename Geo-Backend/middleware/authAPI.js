
const { User } = require('../models');

async function findByApiKey(id) {
    try {
        const user = await User.findOne({
            where: { id: id }
        });

        if (!user) {
            throw new Error('User not found');
        }
        return user;
    } catch (err) {
        console.error('Error in finding user by API Key:', err.message);
    }
}

module.exports = { findByApiKey };
