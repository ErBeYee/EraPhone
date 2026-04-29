import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/AxiosInstance";
import "./Indoregion.css";

// Komponen ini bisa dipakai di mana saja (checkout, profil, dll)
// Contoh penggunaan standalone sebagai halaman demo
const Indoregion = ({ onChange }) => {
  const [provinsi, setProvinsi] = useState([]);
  const [kabupaten, setKabupaten] = useState([]);
  const [kecamatan, setKecamatan] = useState([]);
  const [kelurahan, setKelurahan] = useState([]);

  const [selProvinsi, setSelProvinsi] = useState("");
  const [selKabupaten, setSelKabupaten] = useState("");
  const [selKecamatan, setSelKecamatan] = useState("");
  const [selKelurahan, setSelKelurahan] = useState("");

  const [loadProv, setLoadProv] = useState(false);
  const [loadKab, setLoadKab] = useState(false);
  const [loadKec, setLoadKec] = useState(false);
  const [loadKel, setLoadKel] = useState(false);

  useEffect(() => {
    getProvinsi();
  }, []);

  const getProvinsi = async () => {
    setLoadProv(true);
    try {
      const res = await axiosInstance.get("/eraphone/wilayah/provinsi");
      setProvinsi(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadProv(false);
    }
  };

  const handleProvinsi = async (e) => {
    const id = e.target.value;
    const nama = e.target.options[e.target.selectedIndex].text;
    setSelProvinsi(id);
    setSelKabupaten("");
    setSelKecamatan("");
    setSelKelurahan("");
    setKabupaten([]);
    setKecamatan([]);
    setKelurahan([]);

    if (!id) return;
    setLoadKab(true);
    try {
      const res = await axiosInstance.get(`/eraphone/wilayah/kabupaten/${id}`);
      setKabupaten(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadKab(false);
    }
    onChange?.({ provinsi: nama, kabupaten: "", kecamatan: "", kelurahan: "" });
  };

  const handleKabupaten = async (e) => {
    const id = e.target.value;
    const nama = e.target.options[e.target.selectedIndex].text;
    setSelKabupaten(id);
    setSelKecamatan("");
    setSelKelurahan("");
    setKecamatan([]);
    setKelurahan([]);

    if (!id) return;
    setLoadKec(true);
    try {
      const res = await axiosInstance.get(`/eraphone/wilayah/kecamatan/${id}`);
      setKecamatan(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadKec(false);
    }
    onChange?.({
      provinsi: provinsi.find((p) => p.id === selProvinsi)?.name,
      kabupaten: nama,
      kecamatan: "",
      kelurahan: "",
    });
  };

  const handleKecamatan = async (e) => {
    const id = e.target.value;
    const nama = e.target.options[e.target.selectedIndex].text;
    setSelKecamatan(id);
    setSelKelurahan("");
    setKelurahan([]);

    if (!id) return;
    setLoadKel(true);
    try {
      const res = await axiosInstance.get(`/eraphone/wilayah/kelurahan/${id}`);
      setKelurahan(res.data.data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoadKel(false);
    }
  };

  const handleKelurahan = (e) => {
    setSelKelurahan(e.target.value);
    const nama = e.target.options[e.target.selectedIndex].text;
    onChange?.({
      provinsi: provinsi.find((p) => p.id === selProvinsi)?.name,
      kabupaten: kabupaten.find((k) => k.id === selKabupaten)?.name,
      kecamatan: kecamatan.find((k) => k.id === selKecamatan)?.name,
      kelurahan: nama,
    });
  };

  const SelectBox = ({ label, value, onChange, options, loading, disabled }) => (
    <div className="region-group">
      <label>{label}</label>
      <select value={value} onChange={onChange} disabled={disabled || loading}>
        <option value="">{loading ? "Memuat..." : `-- Pilih ${label} --`}</option>
        {options.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.name}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="indoregion-wrapper">
      <SelectBox
        label="Provinsi"
        value={selProvinsi}
        onChange={handleProvinsi}
        options={provinsi}
        loading={loadProv}
      />
      <SelectBox
        label="Kabupaten / Kota"
        value={selKabupaten}
        onChange={handleKabupaten}
        options={kabupaten}
        loading={loadKab}
        disabled={!selProvinsi}
      />
      <SelectBox
        label="Kecamatan"
        value={selKecamatan}
        onChange={handleKecamatan}
        options={kecamatan}
        loading={loadKec}
        disabled={!selKabupaten}
      />
      <SelectBox
        label="Kelurahan / Desa"
        value={selKelurahan}
        onChange={handleKelurahan}
        options={kelurahan}
        loading={loadKel}
        disabled={!selKecamatan}
      />
    </div>
  );
};

export default Indoregion;
