import { useState, useEffect } from "react";
import { fetchBooks } from "../lib/apiServiceBook";

export function useBooks() {
    const [books, setBooks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function load() {
            try {
                const data = await fetchBooks();
                setBooks(data);
            } catch {
                setError("Error al cargar los libros :C");
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    return { books, loading, error };
}
