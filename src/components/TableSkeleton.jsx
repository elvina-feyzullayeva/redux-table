import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Skeleton,
} from "@mui/material";

export default function TableSkeleton({ rows = 5 }) {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Image</TableCell>
            <TableCell>Title</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {Array.from(new Array(rows)).map((_, index) => (
            <TableRow key={index}>
              <TableCell>
                <Skeleton variant="rectangular" width={50} height={50} />
              </TableCell>

              <TableCell>
                <Skeleton width="80%" />
              </TableCell>

              <TableCell>
                <Skeleton width="60%" />
              </TableCell>

              <TableCell>
                <Skeleton width="40%" />
              </TableCell>

              <TableCell>
                <Skeleton width="50%" />
              </TableCell>

              <TableCell>
                <Skeleton variant="rectangular" width={120} height={30} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}