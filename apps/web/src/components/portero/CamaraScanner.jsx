'use client'

import { useEffect, useRef } from 'react'
import { Html5Qrcode, Html5QrcodeScannerState } from 'html5-qrcode'

function stopScanner(scanner) {
  try {
    const state = scanner.getState?.()
    const puedeParar =
      state === Html5QrcodeScannerState.SCANNING ||
      state === Html5QrcodeScannerState.PAUSED

    if (!puedeParar) return Promise.resolve()
    return scanner.stop().catch(() => {})
  } catch {
    return Promise.resolve()
  }
}

export default function CamaraScanner({ onScan }) {
  const didInit = useRef(false)
  const didScan = useRef(false)

  useEffect(() => {
    if (didInit.current) return
    didInit.current = true

    const scanner = new Html5Qrcode('qr-reader')

    scanner.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 220, height: 220 } },
      (token) => {
        if (didScan.current) return
        didScan.current = true
        stopScanner(scanner).finally(() => onScan(token))
      },
      () => {},
    ).catch(() => {})

    return () => {
      stopScanner(scanner)
    }
  }, [onScan])

  return (
    <div
      id="qr-reader"
      className="w-full rounded-xl overflow-hidden [&_video]:rounded-xl"
    />
  )
}
