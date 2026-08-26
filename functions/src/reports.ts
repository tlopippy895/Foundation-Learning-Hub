export async function handleGenerateDiagnosticReportFunction(data: {
  pupilName: string;
  classLevel: string;
}) {
  return {
    reportTitle: `Diagnostic Report for ${data.pupilName}`,
    status: 'generated',
  };
}
