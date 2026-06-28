const songModel = require("../models/song.model")
const id3 = require("node-id3")
const storageServices = require("../services/storage.services")


async function uploadSong(req, res) {
    if (!req.file) {
        return res.status(400).json({
            message: "No song file was uploaded. Use the form field name 'song'."
        })
    }

    const songBuffer = req.file.buffer
    const { mood } = req.body

    const tags = id3.read(songBuffer)
    
    const [songFile, posterFile] = await Promise.all([
        storageServices.uploadFile({
            buffer: songBuffer,
            filename: tags.title,
            folder: "/cohort-2/moodify/songs"
        }),
        storageServices.uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title + ".jpeg",
            folder: "/cohort-2/moodify/posters"
        })
    ])

    const song = await songModel.create({
        title: tags.title,
        url: songFile.url,
        posterUrl: posterFile.url,
        mood
    })

      res.status(201).json({
        message : "Song created successfully",
        song
       
    })
    
    
}

async function getSong(req, res) {
    const { mood } = req.query

    const query = mood ? { mood } : {}
    const songs = await songModel.find(query)

    res.status(200).json({
        message: "songs fetched succesfully.",
        songs
    })
}

module.exports = {
    uploadSong,
    getSong
}