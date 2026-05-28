//import { LatLngExpression, LatLngTuple } from 'leaflet';
import {MapContainer, Marker, Popup, TileLayer} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css";
import "leaflet-defaulticon-compatibility";
import type {LatLngExpression} from "leaflet";
import useThemeConfig from "@/hooks/useThemeConfig.ts";
import useIsMobile from "@/hooks/useIsMobile.ts";
import {AppLayoutConfig} from "@/configs/applayout.config.ts";
import {RegistryApi, type RegistryResponseItem} from "@/api/registry.api.ts";
//import {getRouteApi, Route, useLocation, useSearch} from "@tanstack/react-router";

interface MapProps {
  center: LatLngExpression,
  zoom: number,
  description?: string
}

// 55.755863, 37.617700 Russia
// 44.948237, 34.100327 Simferopol
const defaultCoordinates: MapProps = {
  center: [44.948237, 34.100327],
  zoom: 16
}

//const routeApi = getRouteApi('/_app/system/monitoring');

export default function MonitoringPage({coordinates=defaultCoordinates, markers=undefined}:{
  coordinates?: MapProps,
  markers?: MapProps[],
}) {

  const isMobile = useIsMobile();
  const {themeConfig} = useThemeConfig();
//  const latlng = useSearch(routeApi);
  // http://localhost:5173/system/monitoring?lat=1&lng=2

  const {data, isSuccess, error} = RegistryApi.useGetRegistries({
    raw: true,
  });

  if( error ) console.log(error );


  function getMapContainerHeight() {
    if( isMobile ) {
      return AppLayoutConfig.navHeader.height + AppLayoutConfig.navMobile.height;
    }

    switch (themeConfig.navMode) {
      case 'top':
        return AppLayoutConfig.navHeader.height
          + AppLayoutConfig.navTop.height
          + AppLayoutConfig.appFooter.height
          + (AppLayoutConfig.appContent.padding*2);
      default:
        return AppLayoutConfig.navHeader.height
          + AppLayoutConfig.appFooter.height
          + (AppLayoutConfig.appContent.padding*2);
    }
  }

  return (
    <>
      <MapContainer
        zoom={coordinates ? coordinates.zoom : 16}
        minZoom={4}
        maxZoom={25}
        fadeAnimation
        markerZoomAnimation
        zoomAnimation
        center={coordinates ? coordinates.center : undefined}
        scrollWheelZoom={false}
        style={{
          height: `calc(100vh - ${getMapContainerHeight()}px)`,
          width: '100%',
      }}

      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url='https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
        />

        { markers && markers.map( marker => {
          return (
            <Marker opacity={0.7} position={marker.center} draggable={false}>
              { marker.description && <Popup>Hey ! I study here</Popup> }
            </Marker>
          );
        })}

        { isSuccess && data && Array.isArray(data?.data) && data.data.map((registry: RegistryResponseItem) => {
          console.log( registry );
          return (
            <Marker key={registry.id} opacity={0.7} position={[ registry.location.latitude, registry.location.longitude ]} draggable={false}>
              <Popup>
                <strong>{registry.name}</strong><br/>{registry.description}
              </Popup>
            </Marker>
          )
        })}

        {/*<Marker opacity={0.7} position={mapProps.center} draggable={false}>*/}
        {/*  <Popup>Hey ! I study here</Popup>*/}
        {/*</Marker>*/}
      </MapContainer>
    </>
  );
}