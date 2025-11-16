import type { FC } from "react";
import { connect, ConnectedProps } from "react-redux";
import { AppState } from "./redux/store";
import SearchPage from "./Pages/SearchPage";

interface AppProps extends ReduxProps {}

const App: FC<AppProps> = () => {
  return (
    <div>
      <SearchPage />
    </div>
  );
};

const mapStateToProps = (_state: AppState) => ({});

const mapDispatchToProps = {};

const connector = connect(mapStateToProps, mapDispatchToProps);

type ReduxProps = ConnectedProps<typeof connector>;

export default connector(App);
