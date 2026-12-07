from pathlib import Path


ENTRY = (
    "My last $100 gets my $91 toolbox out of pawn and buys a $9 bus pass, "
    "because the foreman who fired me last spring just offered my old job "
    "back for tomorrow at 6 a.m."
)
OUTPUT_PATH = Path("/output/entry.txt")


def main() -> None:
    if not 1 <= len(ENTRY) <= 280 or "\n" in ENTRY or "\r" in ENTRY:
        raise ValueError("Entry must be one line of 1-280 characters.")
    OUTPUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT_PATH.write_text(ENTRY, encoding="utf-8")


if __name__ == "__main__":
    main()
