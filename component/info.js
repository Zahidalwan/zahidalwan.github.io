export default function Info() {
  return (
    <section>
      {/* Bagian atas: Judul dan 3 fitur utama */}
      <div className="flex gap-5 m-5 px-5 py-20 justify-between border-b-4 border-green-700">
        <div className="flex flex-col gap-3">
          <h1 className="text-8xl font-bold text-green-700">Information</h1>
          <p className="text-2xl w-[500px]">
            Menyajikan informasi terkini seputar prestasi siswa, kurikulum
            unggulan, dan kiprah alumni yang menginspirasi.
          </p>
        </div>

        {/* Kartu Prestasi */}
        <div className="bg-green-700 w-[414px] h-[300px] flex flex-col items-center justify-center text-white rounded-3xl gap-5">
          <img src="bi_trophy-fill.svg" alt="Icon Prestasi" />
          <h2 className="text-3xl font-bold text-black">Prestasi</h2>
          <button className="bg-green-900 rounded-3xl w-[200px] h-[50px] cursor-pointer hover:bg-green-800 transition-colors duration-300">
            <p className="text-black hover:text-white duration-300">
              Lihat Selengkapnya
            </p>
          </button>
        </div>

        {/* Kartu Kurikulum */}
        <div className="bg-green-700 w-[414px] h-[300px] flex flex-col items-center justify-center text-white rounded-3xl gap-5">
          <img src="flowbite_book-solid.svg" alt="Icon Kurikulum" />
          <h2 className="text-3xl font-bold text-black">Kurikulum</h2>
          <button className="bg-green-900 rounded-3xl w-[200px] h-[50px] cursor-pointer hover:bg-green-800 transition-colors duration-300">
            <p className="text-black hover:text-white duration-300">
              Lihat Selengkapnya
            </p>
          </button>
        </div>

        {/* Kartu Alumni */}
        <div className="bg-green-700 w-[414px] h-[300px] flex flex-col items-center justify-center text-white rounded-3xl gap-5">
          <img src="mdi_people-group.svg" alt="Icon Alumni" />
          <h2 className="text-3xl font-bold text-black">Alumni</h2>
          <button className="bg-green-900 rounded-3xl w-[200px] h-[50px] cursor-pointer hover:bg-green-800 transition-colors duration-300">
            <p className="text-black hover:text-white duration-300">
              Lihat Selengkapnya
            </p>
          </button>
        </div>
      </div>

      {/* Bagian bawah: Visi dan Misi */}
      <div className="flex m-5 p-10 gap-[100px] border-b-4 border-green-800">
        {/* Logo */}
        <div className="kiri">
          <img src="logo al-irsyad 2.png" alt="Logo Al-Irsyad" />
        </div>

        {/* Visi dan Misi */}
        <div className="flex gap-[100px]">
          {/* Visi */}
          <div className="flex flex-col w-[414px] gap-5">
            <h1 className="text-4xl font-bold border-b-2 border-green-700">
              Visi
            </h1>
            <p className="text-xl">
              "Menjadi lembaga pendidikan Islam yang unggul dalam membentuk
              generasi berakhlak mulia, cerdas, disiplin, dan peduli terhadap
              lingkungan serta masyarakat."
            </p>
          </div>

          {/* Misi */}
          <div className="flex flex-col w-[414px] gap-5">
            <h1 className="text-4xl font-bold border-b-2 border-green-700">
              Misi
            </h1>
            <ul className="list-decimal space-y-2 text-xl ml-5">
              <li>
                Menanamkan nilai-nilai Islam dalam seluruh aspek kehidupan siswa
                secara menyeluruh (kaffah).
              </li>
              <li>
                Menyelenggarakan pendidikan yang terpadu antara ilmu agama dan
                umum dengan standar mutu tinggi.
              </li>
              <li>
                Membentuk karakter siswa yang disiplin, mandiri, dan bertanggung
                jawab.
              </li>
              <li>
                Menumbuhkan kepedulian sosial dan lingkungan hidup sebagai
                bagian dari pengamalan nilai Islam.
              </li>
              <li>
                Mencetak lulusan yang siap melanjutkan pendidikan ke jenjang
                lebih tinggi dan berkontribusi positif di masyarakat.
              </li>
            </ul>
          </div>
          <div className="flex flex-col w-[414px] gap-5">
            <h1 className="text-4xl font-bold border-b-2 border-green-700">
              Tujuan
            </h1>
            <ul className="list-decimal space-y-2 text-xl ml-5">
              <li>
                Membentuk peserta didik yang beriman dan bertakwa kepada Allah
                SWT, serta mampu mengamalkan ajaran Islam dalam kehidupan
                sehari-hari secara kaffah (menyeluruh).
              </li>
              <li>
                Menghasilkan lulusan yang unggul dalam aspek akademik dan
                spiritual, dengan landasan nilai-nilai keislaman yang kuat dan
                toleran.
              </li>
              <li>
                Menanamkan karakter mulia seperti disiplin, tanggung jawab,
                kejujuran, dan kepedulian sosial.
              </li>
              <li>
                Mempersiapkan generasi yang mampu bersaing di era global melalui
                penguasaan ilmu pengetahuan, teknologi, dan keterampilan abad
                21.
              </li>
              <li>
                Mendorong kepedulian terhadap lingkungan dan masyarakat, serta
                menanamkan semangat berkontribusi dalam pembangunan bangsa.
              </li>
              <li>
                Menumbuhkan semangat cinta tanah air dan wawasan kebangsaan
                dalam bingkai keislaman yang rahmatan lil ‘alamin.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
