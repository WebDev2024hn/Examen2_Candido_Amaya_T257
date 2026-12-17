import Link from "next/link";

export default function Home() {
    return (
        <div className="container mt-5 text-center">
            <h1 className="mb-4">Dashboard de Productos</h1>

            <p className="mb-4">
                Selecciona el gráfico que deseas consultar.
            </p>

            <div className="d-flex justify-content-center gap-3">
                <Link
                    href="/promedio"
                    className="btn btn-primary"
                >
                    Promedio por categoría
                </Link>

                <Link
                    href="/marcas"
                    className="btn btn-success"
                >
                    Cantidad por marca
                </Link>
            </div>
        </div>
    );
}