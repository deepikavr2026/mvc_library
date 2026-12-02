import Book from '../models/Book.js';

//Add book
export const addBook=async(requestAnimationFrame,res)=>{
    try{
        const {title,author,category,price,quantity,publishYear}=req.body;
        const book=await Book.create({
            title,
            author,
            category,
            price,
            quantity,
            publishYear
        });
        res.status(201).json({
            message:"Book added successfully"
        });

    }catch(error){
        res.status(500).json({
            message:error.message
        })

    }
}

//get all books
export const getBooks=async(req,res)=>{
    try{
        const books=await Book.find().Sort({createdAt:-1});
        res.status(200).json(books);

    }catch(error){
        res.status(500).json({
            message:error.message
        })

    }
}

//Get a single book
export const getBookById=async(req,res)=>{
    try{
        const book=await Book.findById(req.params.id);
        if(!book){
            return res.status(404).json({
                message:"Book not found"
            })
        }
        res.status(200).json(book);

    }catch(error){
        res.status(500).json({
            message:error.message
        })

    }
}

//update book
export const updateBook=async(req,res)=>{
    try{
        const book=await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
        );
        if(!book){
            return res.status(404).json({
                message:"Book not found"
            })
        }
        res.status(200).json({
            message:"Book updated successfully"
        })

    }catch(error){
        res.status(500).json({
            message:error.message
        })

    }
}

//delete a book
export const deleteBook=async(req,res)=>{
    try{
        const book=await Book.findByIdAndDelete(req.params.id);
        if(!book){
            return res.status(404).json({
                message:"Book not found"
            })
        }
        res.status(200).json({
            message:"Book deleted successfully"
        })

    }catch(error){
        res.status(500).json({
            message:error.message
        })
    }
}