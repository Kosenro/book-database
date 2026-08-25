"use client"
import PropTypes, { InferProps } from 'prop-types';
import { useEffect, useRef } from 'react';
import JsBarcode from 'jsbarcode';

type BarcodeProps = {
  value: string;
};

const Barcode = ({ value }: BarcodeProps): JSX.Element => {
  const barcodeRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (barcodeRef.current) {
      JsBarcode(barcodeRef.current, value, {
        format: 'CODE128',
        displayValue: false,
      });
    }
  }, [value]);

  return <svg ref={barcodeRef}></svg>;
};

Barcode.propTypes = {
  value: PropTypes.string.isRequired,
} as InferProps<BarcodeProps>;

export default Barcode;
