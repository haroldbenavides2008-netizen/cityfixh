export async function getReports() {
  const SUPABASE_URL = "https://qszmmebqkjxxbiadvjih.supabase.co";

  const API_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFzem1tZWJxa2p4eGJpYWR2amloIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODAyNjc5NTIsImV4cCI6MjA5NTg0Mzk1Mn0.YizItl3VgXT-WR4E6-yRACyPKi_TXrVa2pcIS5TJUSc";

  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/reports?select=*`,
    {
      headers: {
        apikey: API_KEY,
        Authorization: `Bearer ${API_KEY}`
      }
    }
  );

  if (!response.ok) {
    throw new Error(`Error HTTP: ${response.status}`);
  }

  const reports = await response.json();

  console.log("DATOS DE SUPABASE:");
  console.log(JSON.stringify(reports, null, 2));

  return reports;
}