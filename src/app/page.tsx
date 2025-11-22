import Link from 'next/link';

export default function Home() {
  return (
    <main className=' bg-amber-300 p-6'>
      <h1 className='text-3xl font-bold'> Selamat Datang di Toko Kami</h1>
      <p className=' mt-2 text-2xl text-gray-300'></p>

      <div className='mt-4 flex gap-5 rounded bg-green-400 p-4'>
        <Link href='/products'>
          <button className='rounded bg-blue-400 px-4 py-2 text-2xl text-white hover:bg-green-400'>
            Lihat Produk
          </button>
        </Link>
      </div>
    </main>
  );
}
