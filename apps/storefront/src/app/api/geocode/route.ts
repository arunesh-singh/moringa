import { NextResponse } from 'next/server'

const GEOCODE_API_URL = 'https://maps.googleapis.com/maps/api/geocode/json'

export async function GET(req: Request) {
   try {
      const apiKey = process.env.GOOGLE_MAPS_API_KEY

      if (!apiKey) {
         return NextResponse.json(
            { success: false, error: 'API key not configured' },
            { status: 500 }
         )
      }

      const { searchParams } = new URL(req.url)
      const mode = searchParams.get('mode')

      let params: URLSearchParams

      if (mode === 'forward') {
         const address = searchParams.get('address')
         if (!address) {
            return NextResponse.json(
               { success: false, error: 'Address parameter required' },
               { status: 400 }
            )
         }
         params = new URLSearchParams({ address, key: apiKey })
      } else if (mode === 'reverse') {
         const lat = searchParams.get('lat')
         const lng = searchParams.get('lng')
         if (!lat || !lng) {
            return NextResponse.json(
               { success: false, error: 'lat and lng parameters required' },
               { status: 400 }
            )
         }
         params = new URLSearchParams({ latlng: `${lat},${lng}`, key: apiKey })
      } else {
         return NextResponse.json(
            { success: false, error: 'Mode must be "forward" or "reverse"' },
            { status: 400 }
         )
      }

      const response = await fetch(`${GEOCODE_API_URL}?${params}`)
      const data = await response.json()

      if (data.status !== 'OK') {
         console.error('[GEOCODE_API_ERROR]', data.status, data.error_message)
         return NextResponse.json(
            {
               success: false,
               error: data.error_message || `Geocoding failed: ${data.status}`,
            },
            { status: 400 }
         )
      }

      const result = data.results[0]
      return NextResponse.json({
         success: true,
         data: {
            formatted_address: result.formatted_address,
            lat: result.geometry.location.lat,
            lng: result.geometry.location.lng,
            place_id: result.place_id,
            address_components: result.address_components,
         },
      })
   } catch (error) {
      console.error('[GEOCODE_API_ERROR]', error)
      return NextResponse.json(
         { success: false, error: 'Internal server error' },
         { status: 500 }
      )
   }
}
