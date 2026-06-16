
import { Book } from "../../Models/books/book-schema";


const getAllbooks = async (req, res) => {
  try {
    const allbooks = await Book.find();   //   db quarry  return in arrey
    if (allbooks.length === 0) {
      return status(404).json({
        message: "books not matched",
        status: 404,
      });
    }
    return res.status(200).json({
      message: "books are  matched",
      status: 200,
       getAllbooks: allbooks
    });
  } catch (error) {
    return res.status(500).json({
      message: "internanl server error",
      status: 500,
     
    });
  }
};
export default getAllbooks;