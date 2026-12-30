import { useEffect, useRef, useState } from "react";
import * as mapboxgl from "mapbox-gl/esm";
import "mapbox-gl/dist/mapbox-gl.css";
import MapboxGeocoder from "@mapbox/mapbox-gl-geocoder";
import "@mapbox/mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css";

const HCM = [106.7009, 10.7769]; // [longitude, latitude]
const PLACEHOLDER_TOKEN = "pk.DAN_TOKEN_PUBLIC_CUA_BAN";

function isLikelyMapboxPublicToken(value) {
  if (!value || value === PLACEHOLDER_TOKEN) return false;
  return value.startsWith("pk.") && value.split(".").length >= 3 && value.length > 30;
}

function MapView({ onLocationChange, compact = false }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);
  const [mapError, setMapError] = useState("");
  const token = import.meta.env.VITE_MAPBOX_TOKEN?.trim() || "";
  const hasValidToken = isLikelyMapboxPublicToken(token);

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  useEffect(() => {
    if (!hasValidToken || !containerRef.current) return;

    let map = null;
    let marker = null;
    let geocoder = null;

    function handleGeocoderResult(event) {
      const center = event.result?.center;
      if (!center || !marker) return;
      const [lng, lat] = center;
      const placeName = event.result?.place_name || "";
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat, placeName });
    }

    function selectPoint(event) {
      if (!marker) return;
      const { lng, lat } = event.lngLat;
      marker.setLngLat([lng, lat]);
      callbackRef.current?.({ lng, lat });
    }

    try {
      map = new mapboxgl.Map({
        accessToken: token,
        container: containerRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: HCM,
        zoom: 11,
      });
      mapRef.current = map;
      map.addControl(new mapboxgl.NavigationControl());

      marker = new mapboxgl.Marker({ color: "#e63946" })
        .setLngLat(HCM)
        .addTo(map);
      markerRef.current = marker;

      if (!compact) {
        geocoder = new MapboxGeocoder({
          accessToken: token,
          mapboxgl,
          marker: false,
          placeholder: "Tìm địa điểm...",
        });
        map.addControl(geocoder, "top-left");
        geocoder.on("result", handleGeocoderResult);
      }
      map.on("click", selectPoint);
      map.on("error", (event) => {
        if (event?.error?.status === 401) {
          setMapError("Token Mapbox không hợp lệ hoặc bị giới hạn URL (HTTP 401).");
        }
      });
    } catch (err) {
      const msg = err?.message || "Không thể khởi tạo bản đồ Mapbox.";
      queueMicrotask(() => setMapError(msg));
    }

    return () => {
      try {
        geocoder?.off("result", handleGeocoderResult);
      } catch {
        // Bỏ qua lỗi khi dọn dẹp geocoder
      }
      if (map) {
        map.off("click", selectPoint);
        marker?.remove();
        map.remove();
      }
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [compact, hasValidToken, token]);

  if (!hasValidToken) {
    return (
      <p role="alert" className="api-error">
        <code>VITE_MAPBOX_TOKEN</code> chưa hợp lệ hoặc chưa được cấu hình đúng. Hãy dán đúng <strong>Public Access Token</strong> thật từ Mapbox (chuỗi dài bắt đầu bằng <code>pk.eyJ...</code>) vào Secret <code>VITE_MAPBOX_TOKEN</code> trên GitHub (hoặc tệp <code>.env.local</code> khi chạy trên máy).
      </p>
    );
  }

  if (mapError) {
    return (
      <p role="alert" className="api-error">
        Lỗi khởi tạo bản đồ Mapbox: {mapError}
      </p>
    );
  }

  return (
    <div
      ref={containerRef}
      className={compact ? "map-container map-container-footer" : "map-container"}
      aria-label="Bản đồ chọn vị trí"
    />
  );
}

export default MapView;
