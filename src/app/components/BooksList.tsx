"use client";

import { useBooks } from "@/hooks/useBooks";

export default function BooksList() {
    const { books, loading, error } = useBooks();

    if (loading)
        return (
            <div className="flex justify-center py-10">
                <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-gray-400"></div>
            </div>
        );

    if (error)
        return (
            <p className="text-center text-red-500 font-semibold py-4">
                {error}
            </p>
        );

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-4 text-gray-800 text-center">
                Lista de Libros
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {books.map(book => (
                    <div
                        key={book.id}
                        className="p-4 rounded-xl shadow-md bg-white border hover:bg-gray-100 transition-all"
                    >
                        <h3 className="font-semibold text-lg text-gray-900 hover:text-blue-600 hover:tracking-wide easyn-out duration-300">
                            {book.title}
                        </h3>

                        <p className="text-sm text-gray-600 mt-1 hover:text-gray-800">
                            Autor:{" "}
                            <span className="font-medium">
                                {book.authors?.[0]?.name ?? "Desconocido"}
                            </span>
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
