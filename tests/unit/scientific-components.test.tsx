import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { QubitExplorer } from '@/components/scientific/QubitExplorer';
import { OrbitalTransferExplorer } from '@/components/scientific/OrbitalTransferExplorer';

describe('interactive scientific instruments', () => {
  it('updates qubit probabilities when polar angle theta changes', () => {
    render(<QubitExplorer />);
    const thetaSlider = screen.getByLabelText(/Polar Angle θ/i);

    fireEvent.change(thetaSlider, { target: { value: '90' } });
    expect(screen.getAllByText('50.0%')).toHaveLength(2);
  });

  it('recomputes Hohmann transfer delta-v when target altitude changes', () => {
    render(<OrbitalTransferExplorer />);
    const initialOutput = screen.getByText(/3\.857 km\/s/i);
    expect(initialOutput).toBeInTheDocument();

    const targetSlider = screen.getByLabelText(/Target Circular Altitude h₂/i);
    fireEvent.change(targetSlider, { target: { value: '10000' } });
    expect(screen.queryByText(/3\.857 km\/s/i)).not.toBeInTheDocument();
  });
});
