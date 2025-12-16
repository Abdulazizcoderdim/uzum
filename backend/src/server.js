import express from "express"

const app = express()

app.get("/health", (_, res) => {
    res.status(200).json({message: "Success!"})
})

app.listen(3000, () => console.log("Server up listening!!"))