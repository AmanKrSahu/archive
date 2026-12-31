'use client';

import dynamic from 'next/dynamic';
import type { ChartDatum, InteractiveChartProps } from '@/types';

export type { ChartDatum, InteractiveChartProps };

const LazyChartInner = dynamic(
  () =>
    import('recharts').then(mod => {
      const {
        ResponsiveContainer,
        LineChart,
        Line,
        AreaChart,
        Area,
        BarChart,
        Bar,
        XAxis,
        YAxis,
        CartesianGrid,
        Tooltip,
      } = mod;

      function ChartRenderer({
        type = 'line',
        xLabel,
        yLabel,
        primaryName = 'Primary',
        secondaryName = 'Secondary',
        data,
      }: Omit<InteractiveChartProps, 'title' | 'subtitle'>) {
        const hasSecondary = data.some(d => typeof d.secondary === 'number');

        return (
          <div className="h-60 w-full sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              {type === 'bar' ? (
                <BarChart data={data} margin={{ top: 12, right: 18, left: 4, bottom: 18 }}>
                  <CartesianGrid stroke="var(--border-rule)" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="label"
                    stroke="var(--ink-muted)"
                    tick={{ fontSize: 11, fill: 'var(--ink-secondary)' }}
                    label={
                      xLabel
                        ? {
                            value: xLabel,
                            position: 'insideBottom',
                            offset: -10,
                            fill: 'var(--ink-muted)',
                            fontSize: 11,
                          }
                        : undefined
                    }
                  />
                  <YAxis
                    stroke="var(--ink-muted)"
                    tick={{ fontSize: 11, fill: 'var(--ink-secondary)' }}
                    label={
                      yLabel
                        ? {
                            value: yLabel,
                            angle: -90,
                            position: 'insideLeft',
                            fill: 'var(--ink-muted)',
                            fontSize: 11,
                          }
                        : undefined
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border-rule)',
                      color: 'var(--ink-primary)',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="value" name={primaryName} fill="var(--accent-blueprint)" />
                  {hasSecondary ? (
                    <Bar dataKey="secondary" name={secondaryName} fill="var(--accent-brass)" />
                  ) : null}
                </BarChart>
              ) : type === 'area' ? (
                <AreaChart data={data} margin={{ top: 12, right: 18, left: 4, bottom: 18 }}>
                  <CartesianGrid stroke="var(--border-rule)" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="label"
                    stroke="var(--ink-muted)"
                    tick={{ fontSize: 11, fill: 'var(--ink-secondary)' }}
                  />
                  <YAxis
                    stroke="var(--ink-muted)"
                    tick={{ fontSize: 11, fill: 'var(--ink-secondary)' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border-rule)',
                      color: 'var(--ink-primary)',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    name={primaryName}
                    stroke="var(--accent-blueprint)"
                    fill="var(--accent-blueprint-soft)"
                    strokeWidth={2}
                  />
                  {hasSecondary ? (
                    <Area
                      type="monotone"
                      dataKey="secondary"
                      name={secondaryName}
                      stroke="var(--accent-brass)"
                      fill="var(--accent-brass-soft)"
                      strokeWidth={2}
                    />
                  ) : null}
                </AreaChart>
              ) : (
                <LineChart data={data} margin={{ top: 12, right: 18, left: 4, bottom: 18 }}>
                  <CartesianGrid stroke="var(--border-rule)" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="label"
                    stroke="var(--ink-muted)"
                    tick={{ fontSize: 11, fill: 'var(--ink-secondary)' }}
                    label={
                      xLabel
                        ? {
                            value: xLabel,
                            position: 'insideBottom',
                            offset: -10,
                            fill: 'var(--ink-muted)',
                            fontSize: 11,
                          }
                        : undefined
                    }
                  />
                  <YAxis
                    stroke="var(--ink-muted)"
                    tick={{ fontSize: 11, fill: 'var(--ink-secondary)' }}
                    label={
                      yLabel
                        ? {
                            value: yLabel,
                            angle: -90,
                            position: 'insideLeft',
                            fill: 'var(--ink-muted)',
                            fontSize: 11,
                          }
                        : undefined
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'var(--background)',
                      border: '1px solid var(--border-rule)',
                      color: 'var(--ink-primary)',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    name={primaryName}
                    stroke="var(--accent-blueprint)"
                    strokeWidth={2}
                    dot={{ r: 2.5 }}
                  />
                  {hasSecondary ? (
                    <Line
                      type="monotone"
                      dataKey="secondary"
                      name={secondaryName}
                      stroke="var(--accent-brass)"
                      strokeWidth={2}
                      dot={{ r: 2.5 }}
                    />
                  ) : null}
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        );
      }

      return ChartRenderer;
    }),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 items-center justify-center text-xs text-subtle">Loading plot…</div>
    ),
  }
);

export function InteractiveChart({ title, subtitle, data = [], ...rest }: InteractiveChartProps) {
  return (
    <figure className="my-8 bg-background">
      <figcaption className="mb-5 not-italic">
        <div className="text-sm font-semibold tracking-tight text-foreground">{title}</div>
        {subtitle ? <div className="mt-1 text-xs text-subtle">{subtitle}</div> : null}
      </figcaption>
      <LazyChartInner data={data} {...rest} />
    </figure>
  );
}
