import { Head } from '@inertiajs/react';

export default function Home({ message, appName }) {
    return (
        <>
            <Head title="Início" />
            <main className="min-h-screen flex items-center justify-center bg-stone-100 text-stone-900 p-6">
                <div className="max-w-lg w-full bg-white rounded-xl shadow-sm border border-stone-200 p-8 space-y-3">
                    <p className="text-xs font-mono uppercase tracking-widest text-amber-700">
                        {appName}
                    </p>
                    <h1 className="text-2xl font-semibold">
                        Teste Inertia 3 + React
                    </h1>
                    <p className="text-stone-600">{message}</p>
                </div>
            </main>
        </>
    );
}
