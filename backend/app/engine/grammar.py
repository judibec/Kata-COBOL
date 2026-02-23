from lark import Lark

cobol_grammar = """
    start: statement+

    statement: if_statement
             | display_statement
             | move_statement
             | perform_statement
            
    statements: statement+

    if_statement: "IF" condition statements else_block? "END-IF"

    else_block: "ELSE" statements

    display_statement: "DISPLAY" STRING

    move_statement: "MOVE" value "TO" NAME

    perform_statement: "PERFORM" NAME

    condition: simple_condition (LOGIC_OP simple_condition)*
    simple_condition: NAME COMPARATOR value
    LOGIC_OP: "AND" | "OR"

    value: NUMBER | STRING

    COMPARATOR: ">" | "<" | "="

    NAME: /[A-Z_][A-Z0-9_]*/
    STRING: /"[^"]*"/
    NUMBER: /\d+/

    %import common.WS
    %ignore WS
"""

parser = Lark(cobol_grammar,
    parser="lalr",
    propagate_positions=True,
    maybe_placeholders=False)