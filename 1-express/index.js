
// Import depedencies
import express from "express";
import cors from 'cors';
import multer from "multer";
import {GoogleGenAI} from '@google/genai';
import 'dotenv/config';
// Inisialisasi App
// 
// deklarasi variabel javascript
// [const | let] [namaVariabel]= [value]
// [const] --> 1x declare, tidak bisa diubah lagi
// [let] --> 1x declare, tetapi bisa diubah(re-assignment)


const app = express();
const upload = multer(); //akan digunakan dalam recording

const ai = new GoogleGenAI({}); //instantiation menjadi object instance(OOP)


// Inisialisasi middleware
// contoh : app.use(nama middleware())
app.use(cors()); //inisialisasi CORS sebagai middleware
app.use(express.json());

// inisialisasi routing
// consoth : app.get(), app.post(), app.pull(), dll -- Bagian dari standar HTTP
// HTTP Method:
// GET, PUT, POST, PATCH, DELETE, OPTIONS, HEADER

// penulisan
// function biasa --> function namaFunction(){}
// arrow function --> [const namaFunction = ]()=>{}

// alur
// syncronous --> () => {}
// asyncronous --> async () => {}


app.post('/generate-text', async (req, res) => {
    // terima jeroannya, lalu cek disini
    const { prompt } = req.body; //destructuring

    // guard clause(satpam)
    if (!prompt || typeof prompt !== 'string') {
        res.status(400).json({
            success: false,
            message: 'Prompt harus berupa string!',
            data: null
        });

    }

    // jeroannya
    try {
        const aiResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: [
                { text: prompt }
            ],
            // ini untuk config AI lebih jauh lagi
            config: {
                systemInstruction: "Harus dibalas dalam bahasa Manado"
            }
        });

        res.status(200).json({
            success: true,
            message: 'Berhasil dijawab sama Gemini nih!',
            data:aiResponse.text
        });
    } catch(e) {
        console.log(e)
        res.status(500).json({
            success: false,
            message:'Gagal ca, dpe server da masalah sto',
            data:null
        })
    }
});

// servernya harus di serve dulu
app.listen(3000, ()=>{
    console.log('I Love You 3000');
});