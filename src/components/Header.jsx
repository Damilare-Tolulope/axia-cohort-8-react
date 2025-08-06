import styled from 'styled-components';

const Header = () => {
    return(
        <HeadingTitle>
            <Title>Title</Title>
            <nav>
                <NavContainer>
                    <NavItems>Home</NavItems>
                    <NavItems>About</NavItems>
                    <NavItems>Contact</NavItems>
                </NavContainer>
            </nav>
        </HeadingTitle>
    )
}


    const HeadingTitle = styled.header`
        color: white;
        font-size: 20px;
    `;

    const Title = styled.h1`
        color: white;
        font-wight: normal;
        font-size: 24px;
        font-style: italic;
    `

    const NavContainer = styled.ul`
        display: flex;
        align-items: center;
        gap: 30px;
        list-style-type: none;
    `

    const NavItems = styled.li`
        cursor: pointer;
    `

export default Header;