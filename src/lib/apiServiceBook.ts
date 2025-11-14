import {Book} from "../interfaces/Book";

export async function fetchBooks(): Promise<Book[]> {

    const url_api = 'https://gutendex.com/books/?page=1';
    const response =await fetch(url_api);
    if(!response.ok){
        throw new Error('Error al obtener los datos');
    }

    const data = await response.json();
    return data.results.slice(0, 10);
}