const { History } = require("../models");
const axios = require("axios");

const createHistory = async (req, res) => {
    const ip = req.query.ip || "";
    // console.log("IP RECEIVED:", ip);
    const url = ip ? `https://ipinfo.io/${ip}/geo` : "https://ipinfo.io/geo";

    try {
        const response = await axios.get(url, {
            headers: {
                'Cache-Control': 'no-cache'
            }
        });

        if (ip) {
            await History.create({
                ip,
                user_id: req.user.id
            })
        }
        res.status(200).json(response.data)
    } catch (err) {
        res.status(400).json({error: err.message});
    }
}

const getHistory = async (req, res) => {
    try {
        const history = await History.findAll({
            where: {user_id: req.user.id}
        });
        res.status(200).json(history);
    } catch (err) {
        res.status(400).json({error: err.message});
    }
}

const deleteHistory = async (req, res) => {
    const { ids } = req.body;
    try {
        const deleted = await History.destroy({
            where: { id: ids}
        });
        if(deleted){
            res.json({message: 'History deleted successfully!'})
        }
    } catch (err) {
        res.status(400).json({error: err.message});
    }
}

module.exports = {
    createHistory,
    getHistory,
    deleteHistory
}