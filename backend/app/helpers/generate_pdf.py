from weasyprint import HTML, CSS


def generate_pdf(html_string: str, output: str):
    html = HTML(string=html_string)
    pdf = html.write_pdf(
        output, stylesheets=[CSS(string="@page { size: A4; margin: 1cm }")]
    )
    return output
