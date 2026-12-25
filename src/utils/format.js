export const date = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export const rupees = (n) => '₹' + Number(n).toLocaleString('en-IN')

export const badge = (status) => 'badge ' + status.toLowerCase().replace(/ /g, '-')